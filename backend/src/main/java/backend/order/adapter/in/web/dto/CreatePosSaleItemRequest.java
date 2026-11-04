package backend.order.adapter.in.web.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreatePosSaleItemRequest {

    @NotNull(message = "Bien the khong hop le")
    private Long variantId;

    @Min(value = 1, message = "So luong khong hop le")
    private int quantity;
}
