package backend.review.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class ProductReviewsResponse {
    private double average;
    private long count;
    private long star5;
    private long star4;
    private long star3;
    private long star2;
    private long star1;
    private List<ProductReviewResponse> reviews;
}
