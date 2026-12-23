package backend.giftvoucher.domain.service;

import backend.giftvoucher.domain.model.CustomerGiftVoucher;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;

public final class GiftVoucherPolicy {

    private GiftVoucherPolicy() {
    }

    public static boolean isUsable(CustomerGiftVoucher voucher, Instant now) {
        if (voucher == null || voucher.used()) {
            return false;
        }
        Instant anchor = now == null ? Instant.now() : now;
        return voucher.expiresAt() == null || !anchor.isAfter(voucher.expiresAt());
    }

    public static Instant expiresAt(GiftVoucherCampaign campaign, Instant issuedAt) {
        Instant start = issuedAt == null ? Instant.now() : issuedAt;
        int days = Math.max(1, campaign.validDays());
        return start.plus(days, ChronoUnit.DAYS);
    }

    public static long calculateDiscount(long rewardAmountVnd, long eligibleCategorySubtotal) {
        if (rewardAmountVnd < 1 || eligibleCategorySubtotal < 1) {
            return 0L;
        }
        return Math.min(rewardAmountVnd, eligibleCategorySubtotal);
    }

    public static String generateCode(String triggerCategorySlug) {
        String prefix = (triggerCategorySlug == null || triggerCategorySlug.isBlank())
                ? "PMH"
                : "PMH-" + triggerCategorySlug.trim().toUpperCase(Locale.ROOT).replaceAll("[^A-Z0-9]", "");
        if (prefix.length() > 12) {
            prefix = prefix.substring(0, 12);
        }
        long suffix = ThreadLocalRandom.current().nextLong(100_000L, 999_999L);
        return prefix + "-" + suffix;
    }

    public static List<String> normalizeBrandSlugs(List<String> brands) {
        if (brands == null || brands.isEmpty()) {
            return List.of();
        }
        LinkedHashSet<String> unique = new LinkedHashSet<>();
        for (String raw : brands) {
            if (raw == null || raw.isBlank()) {
                continue;
            }
            String slug = raw.trim().toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9_-]", "");
            if (!slug.isBlank()) {
                unique.add(slug);
            }
        }
        return List.copyOf(unique);
    }

    public static List<String> parseBrandSlugs(String raw) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }
        List<String> parts = new ArrayList<>();
        for (String item : raw.split(",")) {
            parts.add(item);
        }
        return normalizeBrandSlugs(parts);
    }

    public static String joinBrandSlugs(List<String> brands) {
        List<String> normalized = normalizeBrandSlugs(brands);
        return normalized.isEmpty() ? "" : String.join(",", normalized);
    }

    /** Empty brand list = applies to every brand in the trigger category. */
    public static boolean matchesTriggerBrand(GiftVoucherCampaign campaign, String productBrandSlug) {
        if (campaign == null) {
            return false;
        }
        List<String> brands = campaign.triggerBrandSlugs();
        if (brands == null || brands.isEmpty()) {
            return true;
        }
        String brand = productBrandSlug == null ? "" : productBrandSlug.trim().toLowerCase(Locale.ROOT);
        return !brand.isBlank() && brands.contains(brand);
    }
}
