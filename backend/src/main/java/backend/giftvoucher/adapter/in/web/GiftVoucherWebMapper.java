package backend.giftvoucher.adapter.in.web;

import backend.giftvoucher.adapter.in.web.dto.CustomerGiftVoucherResponse;
import backend.giftvoucher.adapter.in.web.dto.GiftCampaignResponse;
import backend.giftvoucher.adapter.in.web.dto.UpsertGiftCampaignRequest;
import backend.giftvoucher.application.port.in.command.UpsertGiftCampaignCommand;
import backend.giftvoucher.domain.model.CustomerGiftVoucher;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;
import backend.giftvoucher.domain.service.GiftVoucherPolicy;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

final class GiftVoucherWebMapper {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final DateTimeFormatter DAY_LABEL =
            DateTimeFormatter.ofPattern("dd/MM/yyyy").withZone(BUSINESS_ZONE);

    private GiftVoucherWebMapper() {
    }

    static GiftCampaignResponse toCampaignResponse(GiftVoucherCampaign campaign) {
        return GiftCampaignResponse.builder()
                .id(campaign.id())
                .name(campaign.name())
                .description(campaign.description())
                .triggerCategorySlug(campaign.triggerCategorySlug())
                .redeemCategorySlug(campaign.redeemCategorySlug())
                .triggerBrandSlugs(campaign.triggerBrandSlugs())
                .rewardAmountVnd(campaign.rewardAmountVnd())
                .validDays(campaign.validDays())
                .active(campaign.active())
                .createdAt(instantToIso(campaign.createdAt()))
                .summaryLabel(campaignSummary(campaign))
                .build();
    }

    static UpsertGiftCampaignCommand toCommand(UpsertGiftCampaignRequest request) {
        return new UpsertGiftCampaignCommand(
                request.getName(),
                request.getDescription(),
                request.getTriggerCategorySlug(),
                request.getRedeemCategorySlug(),
                request.getTriggerBrandSlugs(),
                request.getRewardAmountVnd() == null ? 0L : request.getRewardAmountVnd(),
                request.getValidDays() == null ? 0 : request.getValidDays(),
                Boolean.TRUE.equals(request.getActive())
        );
    }

    static CustomerGiftVoucherResponse toIssuedResponse(CustomerGiftVoucher voucher) {
        boolean usable = GiftVoucherPolicy.isUsable(voucher, Instant.now());
        return CustomerGiftVoucherResponse.builder()
                .id(voucher.id())
                .code(voucher.code())
                .rewardAmountVnd(voucher.rewardAmountVnd())
                .redeemCategorySlug(voucher.redeemCategorySlug())
                .sourceOrderCode(voucher.sourceOrderCode())
                .issuedAt(instantToIso(voucher.issuedAt()))
                .expiresAt(instantToIso(voucher.expiresAt()))
                .used(voucher.used())
                .usedOrderCode(voucher.usedOrderCode())
                .usable(usable)
                .summaryLabel(issuedSummary(voucher, usable))
                .build();
    }

    private static String campaignSummary(GiftVoucherCampaign campaign) {
        String brands = campaign.triggerBrandSlugs() == null || campaign.triggerBrandSlugs().isEmpty()
                ? "mọi hãng"
                : String.join(", ", campaign.triggerBrandSlugs());
        return String.format(
                Locale.ROOT,
                "Mua %s (%s) → phiếu %sđ cho %s · %d ngày",
                campaign.triggerCategorySlug(),
                brands,
                formatVnd(campaign.rewardAmountVnd()),
                campaign.redeemCategorySlug(),
                campaign.validDays()
        );
    }

    private static String issuedSummary(CustomerGiftVoucher voucher, boolean usable) {
        String status = voucher.used() ? "đã dùng" : (usable ? "còn hạn" : "hết hạn");
        return String.format(
                Locale.ROOT,
                "Giảm %sđ · %s · đến %s · %s",
                formatVnd(voucher.rewardAmountVnd()),
                voucher.redeemCategorySlug(),
                voucher.expiresAt() == null ? "—" : DAY_LABEL.format(voucher.expiresAt()),
                status
        );
    }

    private static String formatVnd(long amount) {
        return String.format(Locale.GERMAN, "%,d", amount).replace(',', '.');
    }

    private static String instantToIso(Instant instant) {
        return instant == null ? null : instant.toString();
    }
}
