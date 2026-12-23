package backend.payment.adapter.in.web.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonIgnoreProperties(ignoreUnknown = true)
public class SepayWebhookRequest {
    /** Optional explicit order code. */
    private String orderCode;
    private String order_invoice_number;
    private String content;
    private String description;
    private Long amount;
    private Long transferAmount;
    private String notification_type;
}
