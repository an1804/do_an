package backend.review.application.port.out;

import backend.review.domain.model.ProductRatingSummary;

/**
 * Aggregate customer ratings for catalog display.
 */
public interface ProductRatingPort {
    ProductRatingSummary summaryForProduct(Long productId);
}
