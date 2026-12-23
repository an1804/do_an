package backend.review.adapter.in.web.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateReviewVisibilityRequest {
    private boolean hidden;
}
