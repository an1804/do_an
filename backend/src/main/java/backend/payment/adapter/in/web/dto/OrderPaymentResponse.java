package backend.payment.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.Instant;

@Getter
@Builder
public class OrderPaymentResponse {
    private String orderCode;
    private long amount;
    private String paymentMethod;
    private boolean paid;
    private String bankName;
    private String bankCode;
    private String accountNumber;
    private String accountName;
    private String transferContent;
    private String qrImageUrl;
    private String status;
    private Instant expiresAt;
}
