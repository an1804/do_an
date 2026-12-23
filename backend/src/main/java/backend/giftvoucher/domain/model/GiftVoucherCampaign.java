package backend.giftvoucher.domain.model;

import java.time.Instant;
import java.util.List;

public record GiftVoucherCampaign(
        Long id,
        String name,
        String description,
        String triggerCategorySlug,
        String redeemCategorySlug,
        List<String> triggerBrandSlugs,
        long rewardAmountVnd,
        int validDays,
        boolean active,
        Instant createdAt
) {
    public GiftVoucherCampaign {
        triggerBrandSlugs = triggerBrandSlugs == null ? List.of() : List.copyOf(triggerBrandSlugs);
    }
}
