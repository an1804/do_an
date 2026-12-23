package backend.payment.domain.model;

import java.time.Instant;

public record OrderPaymentInfo(
        String orderCode,
        long amount,
        String paymentMethod,
        boolean paid,
        String bankName,
        String bankCode,
        String accountNumber,
        String accountName,
        String transferContent,
        String qrImageUrl,
        String status,
        Instant expiresAt
) {
}
