package backend.review.adapter.in.web;

import backend.review.adapter.in.web.dto.CreateProductReviewRequest;
import backend.review.adapter.in.web.dto.CustomerReviewableResponse;
import backend.review.adapter.in.web.dto.ProductReviewResponse;
import backend.review.adapter.in.web.dto.ProductReviewsResponse;
import backend.review.application.port.in.command.CreateProductReviewCommand;
import backend.review.application.port.in.query.ListProductReviewsUseCase;
import backend.review.domain.model.ManagedProductReview;
import backend.review.domain.model.ProductRatingSummary;
import backend.review.domain.model.ProductReview;
import backend.review.domain.model.ReviewablePurchase;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

final class ReviewWebMapper {

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_OFFSET_DATE_TIME;
    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private ReviewWebMapper() {
    }

    static CreateProductReviewCommand toCommand(String email, CreateProductReviewRequest request) {
        return new CreateProductReviewCommand(
                email,
                request.getProductId(),
                request.getRating(),
                request.getComment()
        );
    }

    static ProductReviewsResponse toResponse(ListProductReviewsUseCase.ProductReviewsView view) {
        ProductRatingSummary summary = view.summary() == null ? ProductRatingSummary.empty() : view.summary();
        return ProductReviewsResponse.builder()
                .average(summary.average())
                .count(summary.count())
                .star5(summary.star5())
                .star4(summary.star4())
                .star3(summary.star3())
                .star2(summary.star2())
                .star1(summary.star1())
                .reviews(view.reviews() == null
                        ? java.util.List.of()
                        : view.reviews().stream().map(ReviewWebMapper::toPublicReviewResponse).toList())
                .build();
    }

    static ProductReviewResponse toPublicReviewResponse(ProductReview review) {
        return ProductReviewResponse.builder()
                .id(review.id())
                .productId(review.productId())
                .authorName(review.authorName())
                .rating(review.rating())
                .comment(review.comment())
                .hidden(false)
                .reply(review.reply())
                .replyAuthorName(review.replyAuthorName())
                .repliedAt(format(review.repliedAt()))
                .createdAt(format(review.createdAt()))
                .build();
    }

    static ProductReviewResponse toManagedResponse(ManagedProductReview review) {
        return ProductReviewResponse.builder()
                .id(review.id())
                .productId(review.productId())
                .productName(review.productName())
                .productSlug(review.productSlug())
                .authorName(review.authorName())
                .rating(review.rating())
                .comment(review.comment())
                .hidden(review.hidden())
                .reply(review.reply())
                .replyAuthorName(review.replyAuthorName())
                .repliedAt(format(review.repliedAt()))
                .createdAt(format(review.createdAt()))
                .build();
    }

    static ProductReviewResponse toReviewResponse(ProductReview review) {
        return toPublicReviewResponse(review);
    }

    static CustomerReviewableResponse toReviewableResponse(ReviewablePurchase item) {
        return CustomerReviewableResponse.builder()
                .productId(item.productId())
                .productSlug(item.productSlug())
                .productName(item.productName())
                .productImage(item.productImage())
                .orderCode(item.orderCode())
                .completedAt(format(item.completedAt()))
                .reviewDeadline(format(item.reviewDeadline()))
                .daysLeft(item.daysLeft())
                .build();
    }

    private static String format(Instant instant) {
        if (instant == null) {
            return null;
        }
        return ISO.format(instant.atZone(ZONE));
    }
}
