package backend.giftvoucher.domain.model;

import java.time.Instant;

public record CustomerGiftVoucher(
        Long id,
        String code,
        Long campaignId,
        String customerPhone,
        long rewardAmountVnd,
        String redeemCategorySlug,
        String sourceOrderCode,
        Instant issuedAt,
        Instant expiresAt,
        boolean used,
        String usedOrderCode
) {
}
