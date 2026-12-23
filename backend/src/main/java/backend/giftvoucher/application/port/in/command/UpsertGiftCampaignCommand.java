package backend.giftvoucher.application.port.in.command;

import java.util.List;

public record UpsertGiftCampaignCommand(
        String name,
        String description,
        String triggerCategorySlug,
        String redeemCategorySlug,
        List<String> triggerBrandSlugs,
        long rewardAmountVnd,
        int validDays,
        boolean active
) {
}
