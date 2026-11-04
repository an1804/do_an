package backend.order.adapter.in.web.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateOrderItemRequest {

    @NotBlank(message = "San pham khong hop le")
    private String productId;

    private String storage;
    private String color;
    private String colorName;

    @Min(value = 1, message = "So luong khong hop le")
    private int quantity;

    @NotNull(message = "Gia san pham khong hop le")
    @Min(value = 1, message = "Gia san pham khong hop le")
    private Long unitPrice;
}
