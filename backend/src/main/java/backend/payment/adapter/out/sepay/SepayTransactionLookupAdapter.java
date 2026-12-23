package backend.payment.adapter.out.sepay;

import backend.payment.application.port.out.FindSepayIncomingPaymentPort;
import backend.payment.application.port.out.model.SepayIncomingPayment;
import backend.payment.application.port.out.model.SepayIncomingPaymentQuery;
import backend.payment.config.SepayProperties;
import com.fasterxml.jackson.databind.JsonNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.Optional;
import java.util.regex.Pattern;

/**
 * Polls SePay Transactions API (v2 then legacy v1), same approach as band-room-management.
 */
@Component
public class SepayTransactionLookupAdapter implements FindSepayIncomingPaymentPort {

    private static final Logger log = LoggerFactory.getLogger(SepayTransactionLookupAdapter.class);
    private static final String SEPAY_V2_TRANSACTIONS_URL = "https://userapi.sepay.vn/v2/transactions";
    private static final String SEPAY_V1_TRANSACTIONS_URL = "https://my.sepay.vn/userapi/transactions/list";
    private static final DateTimeFormatter SEPAY_DATE_TIME_FORMATTER =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
    private static final ZoneId SEPAY_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final Pattern UUID_PATTERN =
            Pattern.compile("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$");

    private final SepayProperties sepayProperties;
    private final RestClient restClient;

    @Autowired
    public SepayTransactionLookupAdapter(SepayProperties sepayProperties) {
        this(sepayProperties, RestClient.create());
    }

    SepayTransactionLookupAdapter(SepayProperties sepayProperties, RestClient restClient) {
        this.sepayProperties = sepayProperties;
        this.restClient = restClient;
    }

    @Override
    public Optional<SepayIncomingPayment> findIncomingPayment(SepayIncomingPaymentQuery query) {
        String accessToken = blankToNull(sepayProperties.getApiAccessToken());
        if (accessToken == null) {
            return Optional.empty();
        }

        Optional<SepayIncomingPayment> v2Payment = querySePayV2(query, accessToken);
        if (v2Payment.isPresent()) {
            return v2Payment;
        }
        return querySePayV1(query, accessToken);
    }

    private Optional<SepayIncomingPayment> querySePayV2(SepayIncomingPaymentQuery query, String accessToken) {
        try {
            JsonNode response = restClient.get()
                    .uri(buildV2TransactionsUri(query))
                    .header("Authorization", "Bearer " + accessToken)
                    .retrieve()
                    .body(JsonNode.class);
            return findMatchingTransaction(response == null ? null : response.path("data"), query);
        } catch (RestClientException | IllegalArgumentException exception) {
            log.warn("Cannot query SePay v2 for order {}", query.paymentReference(), exception);
            return Optional.empty();
        }
    }

    private Optional<SepayIncomingPayment> querySePayV1(SepayIncomingPaymentQuery query, String accessToken) {
        try {
            JsonNode response = restClient.get()
                    .uri(buildV1TransactionsUri(query))
                    .header("Authorization", "Bearer " + accessToken)
                    .retrieve()
                    .body(JsonNode.class);
            return findMatchingTransaction(response == null ? null : response.path("transactions"), query);
        } catch (RestClientException | IllegalArgumentException exception) {
            log.warn("Cannot query SePay v1 for order {}", query.paymentReference(), exception);
            return Optional.empty();
        }
    }

    private URI buildV2TransactionsUri(SepayIncomingPaymentQuery query) {
        UriComponentsBuilder uriBuilder = UriComponentsBuilder
                .fromHttpUrl(SEPAY_V2_TRANSACTIONS_URL)
                .queryParam("q", query.paymentReference())
                .queryParam("transfer_type", "in")
                .queryParam("transaction_date_from", formatStartOfDay(query))
                .queryParam("transaction_date_to", formatEndOfDay(query))
                .queryParam("amount_in_min", Long.toString(query.expectedAmountVnd()))
                .queryParam("amount_in_max", Long.toString(query.expectedAmountVnd()))
                .queryParam("per_page", 20);

        String bankAccountId = resolveV2BankAccountId();
        if (bankAccountId != null) {
            uriBuilder.queryParam("bank_account_id", bankAccountId);
        }
        return uriBuilder.build().encode().toUri();
    }

    private URI buildV1TransactionsUri(SepayIncomingPaymentQuery query) {
        UriComponentsBuilder uriBuilder = UriComponentsBuilder
                .fromHttpUrl(SEPAY_V1_TRANSACTIONS_URL)
                .queryParam("amount_in", Long.toString(query.expectedAmountVnd()))
                .queryParam("transaction_date_min", query.fromDate().toString())
                .queryParam("transaction_date_max", query.toDate().toString())
                .queryParam("limit", 20);

        String accountNumber = resolveAccountNumber();
        if (accountNumber != null) {
            uriBuilder.queryParam("account_number", accountNumber);
        }
        return uriBuilder.build().encode().toUri();
    }

    private Optional<SepayIncomingPayment> findMatchingTransaction(JsonNode transactions, SepayIncomingPaymentQuery query) {
        if (transactions == null || !transactions.isArray()) {
            return Optional.empty();
        }

        for (JsonNode item : transactions) {
            if (!matchesConfiguredBankAccount(item)) {
                continue;
            }

            Long amountIn = amountVnd(item.path("amount_in"));
            // Full-order checkout: require exact amount (avoids under/over-pay false confirms).
            if (amountIn == null || amountIn.longValue() != query.expectedAmountVnd()) {
                continue;
            }

            String code = text(item.path("code"));
            String content = text(item.path("transaction_content"));
            if (!matchesReference(query.paymentReference(), code, content)) {
                continue;
            }

            Instant transactionAt = parseTransactionAt(text(item.path("transaction_date")));
            if (transactionAt != null
                    && query.orderCreatedAt() != null
                    && transactionAt.isBefore(query.orderCreatedAt().minusSeconds(60))) {
                continue;
            }

            return Optional.of(new SepayIncomingPayment(
                    text(item.path("id")),
                    amountIn,
                    content,
                    code,
                    transactionAt
            ));
        }
        return Optional.empty();
    }

    private String formatStartOfDay(SepayIncomingPaymentQuery query) {
        return SEPAY_DATE_TIME_FORMATTER.format(query.fromDate().minusDays(1).atStartOfDay());
    }

    private String formatEndOfDay(SepayIncomingPaymentQuery query) {
        return SEPAY_DATE_TIME_FORMATTER.format(query.toDate().plusDays(1).atTime(23, 59, 59));
    }

    private boolean matchesConfiguredBankAccount(JsonNode item) {
        String configuredAccountNumber = resolveAccountNumber();
        String actualAccountNumber = text(item.path("account_number"));
        if (configuredAccountNumber != null) {
            if (configuredAccountNumber.equals(actualAccountNumber)) {
                return true;
            }
            if (actualAccountNumber != null) {
                return false;
            }
        }

        String configuredBankAccountId = blankToNull(sepayProperties.getApiBankAccountId());
        if (configuredBankAccountId != null) {
            return configuredBankAccountId.equals(text(item.path("bank_account_id")));
        }
        return configuredAccountNumber == null;
    }

    private String resolveV2BankAccountId() {
        String configuredBankAccountId = blankToNull(sepayProperties.getApiBankAccountId());
        if (configuredBankAccountId == null || !UUID_PATTERN.matcher(configuredBankAccountId).matches()) {
            return null;
        }
        return configuredBankAccountId;
    }

    private boolean matchesReference(String paymentReference, String code, String content) {
        String normalizedReference = normalize(paymentReference);
        return normalizedReference.equals(normalize(code))
                || normalize(content).contains(normalizedReference);
    }

    private String resolveAccountNumber() {
        return blankToNull(sepayProperties.getAccountNumber());
    }

    private Long amountVnd(JsonNode node) {
        if (node == null || node.isMissingNode() || node.isNull()) {
            return null;
        }
        try {
            return Math.round(Double.parseDouble(node.asText()));
        } catch (NumberFormatException exception) {
            return null;
        }
    }

    private Instant parseTransactionAt(String rawDate) {
        if (rawDate == null) {
            return null;
        }
        try {
            return LocalDateTime.parse(rawDate, SEPAY_DATE_TIME_FORMATTER)
                    .atZone(SEPAY_ZONE)
                    .toInstant();
        } catch (DateTimeParseException exception) {
            return null;
        }
    }

    private String text(JsonNode node) {
        if (node == null || node.isMissingNode() || node.isNull()) {
            return null;
        }
        String value = node.asText();
        return value == null || value.isBlank() ? null : value;
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim().toUpperCase().replace("-", "");
    }

    private String blankToNull(String value) {
        return value == null || value.trim().isBlank() ? null : value.trim();
    }
}
