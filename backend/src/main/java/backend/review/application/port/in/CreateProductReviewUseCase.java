package backend.review.application.port.in;

import backend.review.application.port.in.command.CreateProductReviewCommand;
import backend.review.domain.model.ProductReview;

public interface CreateProductReviewUseCase {
    ProductReview create(CreateProductReviewCommand command);
}
