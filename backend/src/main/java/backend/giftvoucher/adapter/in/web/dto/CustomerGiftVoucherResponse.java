package backend.giftvoucher.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CustomerGiftVoucherResponse {
    private Long id;
    private String code;
    private long rewardAmountVnd;
    private String redeemCategorySlug;
    private String sourceOrderCode;
    private String issuedAt;
    private String expiresAt;
    private boolean used;
    private String usedOrderCode;
    private boolean usable;
    private String summaryLabel;
}
