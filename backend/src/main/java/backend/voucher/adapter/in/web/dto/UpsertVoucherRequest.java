package backend.voucher.adapter.in.web.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class UpsertVoucherRequest {

    @NotBlank(message = "Ma voucher khong duoc de trong")
    private String code;

    @NotBlank(message = "Tieu de voucher khong duoc de trong")
    private String title;

    private String description;

    @NotBlank(message = "Loai giam gia khong hop le")
    private String discountType;

    @NotNull(message = "Gia tri giam khong hop le")
    @Positive(message = "Gia tri giam khong hop le")
    private Long discountValue;

    private Long maxDiscount;

    @NotNull(message = "Don toi thieu khong hop le")
    private Long minOrderAmount;

    @NotNull(message = "So luong voucher khong hop le")
    @Positive(message = "So luong voucher phai >= 1")
    private Integer totalQuantity;

    private String startsAt;
    private String endsAt;

    @NotNull(message = "Trang thai active khong hop le")
    private Boolean active;

    /** Empty / null = áp dụng mọi hạng. */
    private List<String> allowedTierCodes;
}
