package backend.review.application.port.in.query;

import backend.review.domain.model.ProductRatingSummary;
import backend.review.domain.model.ProductReview;

import java.util.List;

public interface ListProductReviewsUseCase {
    record ProductReviewsView(ProductRatingSummary summary, List<ProductReview> reviews) {
    }

    ProductReviewsView listByProductSlug(String slug, int limit);
}
