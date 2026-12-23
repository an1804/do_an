package backend.review.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CustomerReviewableResponse {
    private Long productId;
    private String productSlug;
    private String productName;
    private String productImage;
    private String orderCode;
    private String completedAt;
    private String reviewDeadline;
    private long daysLeft;
}
