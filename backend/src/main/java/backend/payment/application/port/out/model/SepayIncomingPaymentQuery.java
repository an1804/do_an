package backend.payment.application.port.out.model;

import java.time.Instant;
import java.time.LocalDate;

public record SepayIncomingPaymentQuery(
        String paymentReference,
        long expectedAmountVnd,
        LocalDate fromDate,
        LocalDate toDate,
        Instant orderCreatedAt
) {
}
