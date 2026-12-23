package backend.review.application.port.in.query;

import backend.review.domain.model.ManagedProductReview;

import java.util.List;

public interface ListAdminReviewsUseCase {
    List<ManagedProductReview> listAll(String query, Boolean hidden);
}
