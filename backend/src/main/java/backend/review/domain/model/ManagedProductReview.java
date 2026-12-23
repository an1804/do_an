package backend.review.domain.model;

import java.time.Instant;

public record ManagedProductReview(
        Long id,
        Long productId,
        String productName,
        String productSlug,
        String authorName,
        int rating,
        String comment,
        boolean hidden,
        String reply,
        String replyAuthorName,
        Instant repliedAt,
        Instant createdAt
) {
}
