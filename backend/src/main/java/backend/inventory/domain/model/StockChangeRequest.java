package backend.inventory.domain.model;

import java.time.Instant;

public record StockChangeRequest(
        Long id,
        Long variantId,
        Long sellerId,
        Long productId,
        String productName,
        String productSlug,
        String category,
        String storage,
        String color,
        String colorName,
        String requestedByEmail,
        int stockBefore,
        int requestedStock,
        int quantityDelta,
        int currentStock,
        StockChangeRequestStatus status,
        String reviewedByEmail,
        Instant reviewedAt,
        String reviewNote,
        Instant createdAt
) {
}
