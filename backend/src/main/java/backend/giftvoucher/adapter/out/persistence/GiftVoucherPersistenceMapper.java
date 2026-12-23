package backend.giftvoucher.adapter.out.persistence;

import backend.giftvoucher.adapter.out.persistence.entity.CustomerGiftVoucherEntity;
import backend.giftvoucher.adapter.out.persistence.entity.GiftVoucherCampaignEntity;
import backend.giftvoucher.domain.model.CustomerGiftVoucher;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;
import backend.giftvoucher.domain.service.GiftVoucherPolicy;

import java.time.Instant;

final class GiftVoucherPersistenceMapper {

    private GiftVoucherPersistenceMapper() {
    }

    static GiftVoucherCampaign toDomain(GiftVoucherCampaignEntity entity) {
        return new GiftVoucherCampaign(
                entity.getId(),
                entity.getName(),
                entity.getDescription() == null ? "" : entity.getDescription(),
                entity.getTriggerCategorySlug(),
                entity.getRedeemCategorySlug(),
                GiftVoucherPolicy.parseBrandSlugs(entity.getTriggerBrandSlugs()),
                entity.getRewardAmountVnd(),
                entity.getValidDays(),
                entity.isActive(),
                entity.getCreatedAt()
        );
    }

    static void apply(GiftVoucherCampaignEntity entity, GiftVoucherCampaign campaign) {
        entity.setName(campaign.name());
        entity.setDescription(campaign.description() == null ? "" : campaign.description());
        entity.setTriggerCategorySlug(campaign.triggerCategorySlug());
        entity.setRedeemCategorySlug(campaign.redeemCategorySlug());
        entity.setTriggerBrandSlugs(GiftVoucherPolicy.joinBrandSlugs(campaign.triggerBrandSlugs()));
        entity.setRewardAmountVnd(campaign.rewardAmountVnd());
        entity.setValidDays(campaign.validDays());
        entity.setActive(campaign.active());
        if (entity.getCreatedAt() == null) {
            entity.setCreatedAt(campaign.createdAt() == null ? Instant.now() : campaign.createdAt());
        }
    }

    static CustomerGiftVoucher toDomain(CustomerGiftVoucherEntity entity) {
        return new CustomerGiftVoucher(
                entity.getId(),
                entity.getCode(),
                entity.getCampaignId(),
                entity.getCustomerPhone(),
                entity.getRewardAmountVnd(),
                entity.getRedeemCategorySlug(),
                entity.getSourceOrderCode(),
                entity.getIssuedAt(),
                entity.getExpiresAt(),
                entity.isUsed(),
                entity.getUsedOrderCode()
        );
    }

    static void apply(CustomerGiftVoucherEntity entity, CustomerGiftVoucher voucher) {
        entity.setCode(voucher.code());
        entity.setCampaignId(voucher.campaignId());
        entity.setCustomerPhone(voucher.customerPhone());
        entity.setRewardAmountVnd(voucher.rewardAmountVnd());
        entity.setRedeemCategorySlug(voucher.redeemCategorySlug());
        entity.setSourceOrderCode(voucher.sourceOrderCode());
        entity.setIssuedAt(voucher.issuedAt() == null ? Instant.now() : voucher.issuedAt());
        entity.setExpiresAt(voucher.expiresAt());
        entity.setUsed(voucher.used());
        entity.setUsedOrderCode(voucher.usedOrderCode());
    }
}
