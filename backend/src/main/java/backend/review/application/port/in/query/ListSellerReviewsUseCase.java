package backend.review.application.port.in.query;

import backend.review.domain.model.ManagedProductReview;

import java.util.List;

public interface ListSellerReviewsUseCase {
    List<ManagedProductReview> listForSeller(String sellerEmail, String query);
}
