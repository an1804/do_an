package backend.review.application.port.in;

import backend.review.domain.model.ProductReview;
import org.springframework.transaction.annotation.Transactional;

public interface ReplyProductReviewUseCase {
    @Transactional
    ProductReview replyAsAdmin(String adminEmail, Long reviewId, String reply);

    @Transactional
    ProductReview replyAsSeller(String sellerEmail, Long reviewId, String reply);
}
