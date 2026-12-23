package backend.voucher.domain.service;

import backend.voucher.domain.model.DiscountType;
import backend.voucher.domain.model.Voucher;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class VoucherDiscountPolicyTest {

    @Test
    void calculatesFixedAndPercentWithCap() {
        Voucher fixed = sample("TECH50K", DiscountType.FIXED, 50_000L, null, 2_000_000L, 100, 100, true, List.of());
        assertEquals(50_000L, VoucherDiscountPolicy.calculateDiscount(fixed, 3_000_000L));
        assertEquals(0L, VoucherDiscountPolicy.calculateDiscount(fixed, 1_000_000L));

        Voucher percent = sample("TECH10", DiscountType.PERCENT, 10L, 300_000L, 1_000_000L, 100, 100, true, List.of());
        assertEquals(200_000L, VoucherDiscountPolicy.calculateDiscount(percent, 2_000_000L));
        assertEquals(300_000L, VoucherDiscountPolicy.calculateDiscount(percent, 5_000_000L));
    }

    @Test
    void respectsActiveWindowAndStock() {
        Instant now = Instant.parse("2026-06-01T00:00:00Z");
        Voucher active = sample("A", DiscountType.FIXED, 10_000L, null, 0L, 50, 10, true, List.of());
        assertTrue(VoucherDiscountPolicy.isCurrentlyActive(active, now));

        Voucher soldOut = sample("B", DiscountType.FIXED, 10_000L, null, 0L, 50, 0, true, List.of());
        assertFalse(VoucherDiscountPolicy.isCurrentlyActive(soldOut, now));

        Voucher inactive = new Voucher(
                1L, "C", "Off", "", DiscountType.FIXED, 10_000L, null, 0L,
                10, 10, null, null, false, now, List.of()
        );
        assertFalse(VoucherDiscountPolicy.isCurrentlyActive(inactive, now));

        Voucher expired = new Voucher(
                2L, "D", "Expired", "", DiscountType.FIXED, 10_000L, null, 0L,
                10, 5, null, Instant.parse("2026-01-01T00:00:00Z"), true, now, List.of()
        );
        assertFalse(VoucherDiscountPolicy.isCurrentlyActive(expired, now));
    }

    @Test
    void emptyAllowedTiersMeansEveryone() {
        Voucher open = sample("ALL", DiscountType.FIXED, 10_000L, null, 0L, 10, 10, true, List.of());
        assertTrue(VoucherDiscountPolicy.isTierAllowed(open, "STANDARD"));
        assertTrue(VoucherDiscountPolicy.isTierAllowed(open, "DIAMOND"));
    }

    @Test
    void restrictedTiersOnlyMatchListed() {
        Voucher vip = sample("VIP", DiscountType.FIXED, 10_000L, null, 0L, 10, 10, true, List.of("GOLD", "DIAMOND"));
        assertTrue(VoucherDiscountPolicy.isTierAllowed(vip, "GOLD"));
        assertTrue(VoucherDiscountPolicy.isTierAllowed(vip, "diamond"));
        assertFalse(VoucherDiscountPolicy.isTierAllowed(vip, "SILVER"));
        assertFalse(VoucherDiscountPolicy.isTierAllowed(vip, "STANDARD"));
    }

    private static Voucher sample(
            String code,
            DiscountType type,
            long value,
            Long max,
            long min,
            int total,
            int remaining,
            boolean active,
            List<String> tiers
    ) {
        return new Voucher(
                1L,
                code,
                code,
                "",
                type,
                value,
                max,
                min,
                total,
                remaining,
                null,
                Instant.parse("2026-12-31T16:59:59Z"),
                active,
                Instant.parse("2026-01-01T00:00:00Z"),
                tiers
        );
    }
}
