package backend.inventory.domain.model;

import java.time.Instant;

public record StockMovement(
        Long id,
        Long variantId,
        String actorEmail,
        String changeType,
        int quantityDelta,
        int stockBefore,
        int stockAfter,
        String referenceCode,
        String note,
        Instant createdAt
) {
}
