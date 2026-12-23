package backend.inventory.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.Instant;

@Getter
@Builder
public class StockMovementResponse {
    private String id;
    private String variantId;
    private String actorEmail;
    private String changeType;
    private int quantityDelta;
    private int stockBefore;
    private int stockAfter;
    private String referenceCode;
    private String note;
    private Instant createdAt;
}
