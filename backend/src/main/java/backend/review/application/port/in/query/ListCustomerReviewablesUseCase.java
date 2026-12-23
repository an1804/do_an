package backend.review.application.port.in.query;

import backend.review.domain.model.ManagedProductReview;
import backend.review.domain.model.ReviewablePurchase;

import java.util.List;

public interface ListCustomerReviewablesUseCase {
    List<ReviewablePurchase> listPending(String customerEmail);

    List<ManagedProductReview> listMine(String customerEmail);
}
