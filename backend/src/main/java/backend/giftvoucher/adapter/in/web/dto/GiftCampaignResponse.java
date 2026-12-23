package backend.giftvoucher.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class GiftCampaignResponse {
    private Long id;
    private String name;
    private String description;
    private String triggerCategorySlug;
    private String redeemCategorySlug;
    private List<String> triggerBrandSlugs;
    private long rewardAmountVnd;
    private int validDays;
    private boolean active;
    private String createdAt;
    private String summaryLabel;
}
