package backend.review.adapter.in.web.dto;

import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReplyProductReviewRequest {

    @Size(max = 2000, message = "Phan hoi toi da 2000 ky tu")
    private String reply;
}
