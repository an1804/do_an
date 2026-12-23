package backend.review.application.port.out;

import backend.review.domain.model.ManagedProductReview;
import backend.review.domain.model.ProductRatingSummary;
import backend.review.domain.model.ProductReview;

import java.util.List;
import java.util.Optional;

public interface ReviewPort {
    ProductRatingSummary summaryForProduct(Long productId);

    List<ProductReview> listVisibleByProductId(Long productId, int limit);

    List<ManagedProductReview> listManagedAll(String query, Boolean hidden);

    List<ManagedProductReview> listManagedBySeller(Long sellerId, String query);

    Optional<ProductReview> findById(Long reviewId);

    List<ProductReview> listByAccountId(Long accountId);

    boolean existsByProductAndAccount(Long productId, Long accountId);

    ProductReview saveNew(ProductReview review);

    ProductReview updateVisibility(Long reviewId, boolean hidden);

    ProductReview updateReply(Long reviewId, String reply, String replyAuthorName);
}
