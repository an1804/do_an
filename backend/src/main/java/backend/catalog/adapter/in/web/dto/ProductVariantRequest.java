package backend.catalog.adapter.in.web.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductVariantRequest {

    @NotBlank(message = "Dung luong khong duoc de trong")
    private String storage;

    @NotBlank(message = "Mau sac khong duoc de trong")
    private String color;

    private String colorName;

    @Min(value = 0, message = "Ton kho khong hop le")
    private Integer stock;

    @NotNull(message = "Gia bien the khong hop le")
    @Positive(message = "Gia bien the khong hop le")
    private Long unitPrice;

    private Long originalPrice;

    private String image;
}
