package backend.giftvoucher.domain.service;

import backend.giftvoucher.domain.model.CustomerGiftVoucher;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class GiftVoucherPolicyTest {

    @Test
    void calculatesDiscountCappedByEligibleSubtotal() {
        assertEquals(0L, GiftVoucherPolicy.calculateDiscount(300_000L, 0L));
        assertEquals(150_000L, GiftVoucherPolicy.calculateDiscount(300_000L, 150_000L));
        assertEquals(300_000L, GiftVoucherPolicy.calculateDiscount(300_000L, 500_000L));
    }

    @Test
    void usableRespectsExpiryAndUsedFlag() {
        Instant now = Instant.parse("2026-11-04T10:00:00Z");
        CustomerGiftVoucher ok = sample(false, now.plus(5, ChronoUnit.DAYS));
        CustomerGiftVoucher used = sample(true, now.plus(5, ChronoUnit.DAYS));
        CustomerGiftVoucher expired = sample(false, now.minus(1, ChronoUnit.HOURS));

        assertTrue(GiftVoucherPolicy.isUsable(ok, now));
        assertFalse(GiftVoucherPolicy.isUsable(used, now));
        assertFalse(GiftVoucherPolicy.isUsable(expired, now));
    }

    @Test
    void expiresAtUsesValidDays() {
        GiftVoucherCampaign campaign = new GiftVoucherCampaign(
                1L, "c", "", "phone", "accessory", List.of(), 300_000L, 30, true, Instant.now()
        );
        Instant issued = Instant.parse("2026-11-04T00:00:00Z");
        assertEquals(issued.plus(30, ChronoUnit.DAYS), GiftVoucherPolicy.expiresAt(campaign, issued));
    }

    @Test
    void matchesTriggerBrandTreatsEmptyAsAllBrands() {
        GiftVoucherCampaign all = new GiftVoucherCampaign(
                1L, "c", "", "phone", "accessory", List.of(), 300_000L, 30, true, Instant.now()
        );
        GiftVoucherCampaign appleOnly = new GiftVoucherCampaign(
                2L, "c", "", "phone", "accessory", List.of("apple"), 300_000L, 30, true, Instant.now()
        );
        assertTrue(GiftVoucherPolicy.matchesTriggerBrand(all, "samsung"));
        assertTrue(GiftVoucherPolicy.matchesTriggerBrand(appleOnly, "apple"));
        assertFalse(GiftVoucherPolicy.matchesTriggerBrand(appleOnly, "samsung"));
    }

    private static CustomerGiftVoucher sample(boolean used, Instant expiresAt) {
        return new CustomerGiftVoucher(
                1L,
                "PMH-PHONE-123456",
                1L,
                "0901234567",
                300_000L,
                "accessory",
                "TS1",
                Instant.parse("2026-11-01T00:00:00Z"),
                expiresAt,
                used,
                used ? "TS2" : null
        );
    }
}
