package backend.order.adapter.in.web.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class CreateOrderRequest {

    @NotBlank(message = "Hinh thuc giao hang khong hop le")
    private String deliveryType;

    @NotBlank(message = "Hinh thuc thanh toan khong hop le")
    private String paymentMethod;

    @NotBlank(message = "Danh xung khong hop le")
    private String customerTitle;

    @NotBlank(message = "Ho ten khong duoc de trong")
    private String customerName;

    @NotBlank(message = "So dien thoai khong duoc de trong")
    private String customerPhone;

    @NotBlank(message = "Tinh/thanh khong duoc de trong")
    private String city;

    @NotBlank(message = "Quan/huyen khong duoc de trong")
    private String district;

    @NotBlank(message = "Dia chi khong duoc de trong")
    private String address;

    private String voucherCode;
    private boolean usePoints;

    @NotEmpty(message = "Gio hang trong")
    @Valid
    private List<CreateOrderItemRequest> items;
}
