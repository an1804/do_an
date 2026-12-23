package backend.order.adapter.in.web.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class CreatePosSaleRequest {

    @NotBlank(message = "Hinh thuc thanh toan khong hop le")
    private String paymentMethod;

    private String customerTitle;
    private String customerName;
    private String customerPhone;
    private String storeName;
    private String voucherCode;

    @NotEmpty(message = "Gio hang trong")
    @Valid
    private List<CreatePosSaleItemRequest> items;
}
