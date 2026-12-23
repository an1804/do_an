package backend.payment.application.service;

import backend.giftvoucher.application.port.in.IssueGiftVouchersForOrderUseCase;
import backend.loyalty.application.port.in.AwardLoyaltyForOrderUseCase;
import backend.loyalty.application.port.in.RedeemLoyaltyPointsUseCase;
import backend.membership.application.port.in.RefreshMembershipForOrderUseCase;
import backend.order.application.port.in.ExpireUnpaidQrOrdersUseCase;
import backend.order.application.port.out.OrderPort;
import backend.order.application.service.OrderCancellationService;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;
import backend.order.domain.model.ShopOrder;
import backend.payment.application.port.in.ConfirmSepayPaymentUseCase;
import backend.payment.application.port.in.query.GetOrderPaymentInfoUseCase;
import backend.payment.application.port.out.FindSepayIncomingPaymentPort;
import backend.payment.application.port.out.model.SepayIncomingPayment;
import backend.payment.application.port.out.model.SepayIncomingPaymentQuery;
import backend.payment.config.SepayProperties;
import backend.payment.domain.model.OrderPaymentInfo;
import backend.payment.domain.service.SepayTransferContent;
import backend.shared.exception.CatalogException;
import backend.shared.exception.OrderException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.util.UriUtils;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;

@Service
public class PaymentUseCaseService implements
        GetOrderPaymentInfoUseCase,
        ConfirmSepayPaymentUseCase,
        ExpireUnpaidQrOrdersUseCase {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private final OrderPort orderPort;
    private final RedeemLoyaltyPointsUseCase redeemLoyaltyPointsUseCase;
    private final OrderCancellationService orderCancellationService;
    private final AwardLoyaltyForOrderUseCase awardLoyaltyForOrderUseCase;
    private final RefreshMembershipForOrderUseCase refreshMembershipForOrderUseCase;
    private final IssueGiftVouchersForOrderUseCase issueGiftVouchersForOrderUseCase;
    private final SepayProperties sepayProperties;
    private final FindSepayIncomingPaymentPort findSepayIncomingPaymentPort;

    public PaymentUseCaseService(
            OrderPort orderPort,
            RedeemLoyaltyPointsUseCase redeemLoyaltyPointsUseCase,
            OrderCancellationService orderCancellationService,
            AwardLoyaltyForOrderUseCase awardLoyaltyForOrderUseCase,
            RefreshMembershipForOrderUseCase refreshMembershipForOrderUseCase,
            IssueGiftVouchersForOrderUseCase issueGiftVouchersForOrderUseCase,
            SepayProperties sepayProperties,
            FindSepayIncomingPaymentPort findSepayIncomingPaymentPort
    ) {
        this.orderPort = orderPort;
        this.redeemLoyaltyPointsUseCase = redeemLoyaltyPointsUseCase;
        this.orderCancellationService = orderCancellationService;
        this.awardLoyaltyForOrderUseCase = awardLoyaltyForOrderUseCase;
        this.refreshMembershipForOrderUseCase = refreshMembershipForOrderUseCase;
        this.issueGiftVouchersForOrderUseCase = issueGiftVouchersForOrderUseCase;
        this.sepayProperties = sepayProperties;
        this.findSepayIncomingPaymentPort = findSepayIncomingPaymentPort;
    }

    @Override
    @Transactional
    public OrderPaymentInfo getPaymentInfo(String orderCode) {
        ShopOrder order = syncFromSepayIfNeeded(requireOrder(orderCode));
        String content = SepayTransferContent.forOrder(order.code());
        String qrUrl = buildVietQrUrl(order.total(), content);
        boolean paid = order.isPaid()
                || order.paymentMethod() == PaymentMethod.STORE_CASH
                || order.status() == OrderStatus.COMPLETED
                || order.status() == OrderStatus.SHIPPING
                || order.status() == OrderStatus.READY_FOR_PICKUP;
        Instant expiresAt = order.paymentMethod() == PaymentMethod.QR_TRANSFER
                ? resolveExpiresAt(order.createdAt())
                : null;
        return new OrderPaymentInfo(
                order.code(),
                order.total(),
                order.paymentMethod().name(),
                paid,
                trim(sepayProperties.getBankName()),
                trim(sepayProperties.getBankCode()),
                trim(sepayProperties.getAccountNumber()),
                trim(sepayProperties.getAccountName()),
                content,
                qrUrl,
                order.status().name(),
                expiresAt
        );
    }

    @Override
    @Transactional
    public ShopOrder confirm(String orderCodeResolved, Long amountVnd, String transferContent) {
        String code = orderCodeResolved == null || orderCodeResolved.isBlank()
                ? SepayTransferContent.extractOrderCode(transferContent)
                : orderCodeResolved.trim().toUpperCase();
        if (code == null || code.isBlank()) {
            code = SepayTransferContent.extractOrderCode(transferContent);
        }
        if (code == null || code.isBlank()) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Khong xac dinh duoc ma don hang tu SePay");
        }

        ShopOrder order = requireOrder(code);
        if (order.paymentMethod() != PaymentMethod.QR_TRANSFER) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Don hang khong thanh toan bang QR");
        }
        if (amountVnd == null || amountVnd <= 0 || amountVnd.longValue() != order.total()) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "So tien SePay khong khop don hang");
        }
        if (order.paidAt() != null) {
            return order;
        }
        if (order.status() == OrderStatus.CANCELLED) {
            throw new OrderException(HttpStatus.CONFLICT, "Don hang da huy, khong the xac nhan thanh toan");
        }
        // A matching transfer confirms payment even if the webhook arrives after the QR window.
        return markPaidAndCommitPoints(order);
    }

    @Override
    @Transactional
    public int expireUnpaidQrOrders() {
        int seconds = sepayProperties.getPaymentExpirationSeconds();
        if (seconds <= 0) {
            return 0;
        }
        Instant cutoff = Instant.now().minusSeconds(seconds);
        int cancelled = 0;
        for (ShopOrder order : orderPort.findUnpaidQrPendingCreatedBefore(cutoff)) {
            try {
                ShopOrder settled = settleUnpaidQr(order);
                if (settled.status() == OrderStatus.CANCELLED) {
                    cancelled++;
                }
            } catch (RuntimeException ignored) {
                // Keep expiring the remaining unpaid QR orders.
            }
        }
        return cancelled;
    }

    @Override
    @Transactional
    public ShopOrder settleUnpaidQr(ShopOrder order) {
        if (order == null) {
            return order;
        }
        return syncFromSepayIfNeeded(order);
    }

    public boolean isValidWebhookSecret(String provided) {
        String expected = sepayProperties.getWebhookSecret();
        if (expected == null || expected.isBlank()) {
            return false;
        }
        return expected.equals(provided == null ? "" : provided.trim());
    }

    private ShopOrder syncFromSepayIfNeeded(ShopOrder order) {
        if (order.paymentMethod() != PaymentMethod.QR_TRANSFER) {
            return order;
        }
        if (order.paidAt() != null || order.status() == OrderStatus.CANCELLED) {
            return order;
        }

        Instant expiresAt = resolveExpiresAt(order.createdAt());
        String token = sepayProperties.getApiAccessToken();
        boolean canPoll = token != null && !token.isBlank();

        if (canPoll) {
            Instant createdAt = order.createdAt() == null ? Instant.now() : order.createdAt();
            LocalDate fromDate = createdAt.atZone(BUSINESS_ZONE).toLocalDate();
            LocalDate toDate = Instant.now().atZone(BUSINESS_ZONE).toLocalDate();

            SepayIncomingPaymentQuery query = new SepayIncomingPaymentQuery(
                    order.code(),
                    order.total(),
                    fromDate,
                    toDate,
                    createdAt
            );

            var match = findSepayIncomingPaymentPort.findIncomingPayment(query);
            if (match.isPresent()) {
                SepayIncomingPayment payment = match.get();
                if (payment.amountVnd() != order.total()) {
                    return order;
                }
                if (expiresAt != null
                        && payment.transactionAt() != null
                        && payment.transactionAt().isAfter(expiresAt)) {
                    return cancelUnpaidQrOrder(order);
                }
                return markPaidAndCommitPoints(order);
            }
        }

        if (expiresAt != null && Instant.now().isAfter(expiresAt)) {
            return cancelUnpaidQrOrder(order);
        }
        return order;
    }

    private ShopOrder markPaidAndCommitPoints(ShopOrder order) {
        ShopOrder paid = orderPort.markPaid(order.id(), Instant.now());
        commitQuotedPoints(paid);
        ShopOrder latest = orderPort.findByCode(paid.code()).orElse(paid);
        if (latest.status() == OrderStatus.COMPLETED) {
            refreshMembershipForOrderUseCase.refreshIfEligible(latest);
            awardLoyaltyForOrderUseCase.awardIfEligible(latest);
            issueGiftVouchersForOrderUseCase.issueIfEligible(latest);
        }
        return latest;
    }

    private void commitQuotedPoints(ShopOrder order) {
        if (order.pointsDiscount() < 1 || order.pointsRedeemed()) {
            return;
        }
        if (!orderPort.markPointsRedeemed(order.id())) {
            return;
        }
        try {
            redeemLoyaltyPointsUseCase.commitRedeemDiscount(order.customerPhone(), order.pointsDiscount());
        } catch (CatalogException | OrderException ex) {
            orderPort.clearPointsRedeemed(order.id());
            throw ex instanceof OrderException orderEx
                    ? orderEx
                    : new OrderException(((CatalogException) ex).getStatus(), ex.getMessage());
        }
    }

    private ShopOrder cancelUnpaidQrOrder(ShopOrder order) {
        if (order.status() == OrderStatus.CANCELLED || order.paidAt() != null) {
            return order;
        }
        return orderCancellationService.cancel(order, "PAYMENT_TIMEOUT", true).orElse(order);
    }

    private Instant resolveExpiresAt(Instant createdAt) {
        int seconds = sepayProperties.getPaymentExpirationSeconds();
        if (seconds <= 0) {
            return null;
        }
        Instant base = createdAt == null ? Instant.now() : createdAt;
        return base.plusSeconds(seconds);
    }

    private ShopOrder requireOrder(String orderCode) {
        String code = orderCode == null ? "" : orderCode.trim();
        return orderPort.findByCode(code)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
    }

    private String buildVietQrUrl(long amount, String addInfo) {
        String template = sepayProperties.getVietQrUrlTemplate();
        if (template == null || template.isBlank()) {
            return "";
        }
        String encodedInfo = UriUtils.encodeQueryParam(addInfo, StandardCharsets.UTF_8);
        String encodedName = UriUtils.encodeQueryParam(trim(sepayProperties.getAccountName()), StandardCharsets.UTF_8);
        return template
                .replace("{bankCode}", trim(sepayProperties.getBankCode()))
                .replace("{accountNumber}", trim(sepayProperties.getAccountNumber()))
                .replace("{amount}", Long.toString(Math.max(0, amount)))
                .replace("{addInfo}", encodedInfo)
                .replace("{accountName}", encodedName);
    }

    private static String trim(String value) {
        return value == null ? "" : value.trim();
    }
}
