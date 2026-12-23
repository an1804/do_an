package backend.review.adapter.in.web.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateProductReviewRequest {

    @NotNull(message = "San pham khong hop le")
    private Long productId;

    @Min(value = 1, message = "So sao phai tu 1 den 5")
    @Max(value = 5, message = "So sao phai tu 1 den 5")
    private int rating;

    @NotBlank(message = "Noi dung danh gia khong duoc de trong")
    private String comment;
}
