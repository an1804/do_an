package backend.review.domain.model;

import java.time.Instant;

public record ProductReview(
        Long id,
        Long productId,
        Long accountId,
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
