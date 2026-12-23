package backend.payment.adapter.in.web;

import backend.order.domain.model.ShopOrder;
import backend.payment.adapter.in.web.dto.SepayWebhookRequest;
import backend.payment.application.service.PaymentUseCaseService;
import backend.shared.exception.OrderException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class SepayWebhookController {

    private final PaymentUseCaseService paymentUseCaseService;

    public SepayWebhookController(PaymentUseCaseService paymentUseCaseService) {
        this.paymentUseCaseService = paymentUseCaseService;
    }

    @PostMapping("/api/payments/sepay/webhook")
    public ResponseEntity<?> webhook(
            @RequestHeader(value = "X-Secret-Key", required = false) String secretKey,
            @RequestBody(required = false) SepayWebhookRequest body
    ) {
        if (!paymentUseCaseService.isValidWebhookSecret(secretKey)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Unauthorized"));
        }
        SepayWebhookRequest payload = body == null ? new SepayWebhookRequest() : body;
        String code = firstNonBlank(payload.getOrderCode(), payload.getOrder_invoice_number());
        String content = firstNonBlank(payload.getContent(), payload.getDescription());
        Long amount = payload.getAmount() != null ? payload.getAmount() : payload.getTransferAmount();
        try {
            ShopOrder order = paymentUseCaseService.confirm(code, amount, content);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "orderCode", order.code(),
                    "status", order.status().name(),
                    "paid", order.paidAt() != null
            ));
        } catch (OrderException ex) {
            return ResponseEntity.status(ex.getStatus()).body(Map.of(
                    "success", false,
                    "error", ex.getMessage() == null ? "Payment confirm failed" : ex.getMessage()
            ));
        }
    }

    private static String firstNonBlank(String a, String b) {
        if (a != null && !a.isBlank()) {
            return a.trim();
        }
        if (b != null && !b.isBlank()) {
            return b.trim();
        }
        return null;
    }
}
