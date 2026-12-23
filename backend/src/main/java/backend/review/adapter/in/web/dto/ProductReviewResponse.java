package backend.review.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ProductReviewResponse {
    private Long id;
    private Long productId;
    private String productName;
    private String productSlug;
    private String authorName;
    private int rating;
    private String comment;
    private boolean hidden;
    private String reply;
    private String replyAuthorName;
    private String repliedAt;
    private String createdAt;
}
