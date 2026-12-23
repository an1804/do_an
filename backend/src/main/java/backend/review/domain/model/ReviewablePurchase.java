package backend.review.domain.model;

import java.time.Instant;

public record ReviewablePurchase(
        Long productId,
        String productSlug,
        String productName,
        String productImage,
        String orderCode,
        Instant completedAt,
        Instant reviewDeadline,
        long daysLeft,
        boolean alreadyReviewed
) {
}
