package backend.review.application.port.in;

import backend.review.domain.model.ProductReview;
import org.springframework.transaction.annotation.Transactional;

public interface UpdateReviewVisibilityUseCase {
    @Transactional
    ProductReview setHidden(Long reviewId, boolean hidden);
}
