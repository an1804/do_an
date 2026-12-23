package backend.payment.application.port.out.model;

import java.time.Instant;

public record SepayIncomingPayment(
        String providerTransactionId,
        long amountVnd,
        String content,
        String code,
        Instant transactionAt
) {
}
