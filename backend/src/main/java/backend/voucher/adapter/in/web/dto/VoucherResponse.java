package backend.voucher.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class VoucherResponse {
    private Long id;
    private String code;
    private String title;
    private String description;
    private String discountType;
    private long discountValue;
    private Long maxDiscount;
    private long minOrderAmount;
    private int totalQuantity;
    private int remainingQuantity;
    private String startsAt;
    private String endsAt;
    private boolean active;
    private String createdAt;
    private String summaryLabel;
    private List<String> allowedTierCodes;
}
