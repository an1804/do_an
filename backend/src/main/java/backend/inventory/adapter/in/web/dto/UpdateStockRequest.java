package backend.inventory.adapter.in.web.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateStockRequest {

    @NotNull(message = "So luong ton kho khong hop le")
    @Min(value = 0, message = "So luong ton kho khong hop le")
    private Integer stock;
}
