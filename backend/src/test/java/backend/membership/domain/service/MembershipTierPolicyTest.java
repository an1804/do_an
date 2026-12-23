package backend.membership.domain.service;

import backend.membership.domain.model.MembershipTier;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class MembershipTierPolicyTest {

    private final List<MembershipTier> tiers = List.of(
            new MembershipTier(1L, "STANDARD", "Thành viên", 0L, BigDecimal.ONE, 0, "STANDARD", true),
            new MembershipTier(2L, "SILVER", "Bạc", 20_000_000L, new BigDecimal("1.50"), 1, "SILVER", true),
            new MembershipTier(3L, "GOLD", "Vàng", 50_000_000L, new BigDecimal("2.00"), 2, "VIP", true),
            new MembershipTier(4L, "DIAMOND", "Kim Cương", 100_000_000L, new BigDecimal("3.00"), 3, "VIP", true)
    );

    @Test
    void resolvesHighestEligibleTier() {
        assertEquals("STANDARD", MembershipTierPolicy.resolve(tiers, 0).code());
        assertEquals("SILVER", MembershipTierPolicy.resolve(tiers, 20_000_000L).code());
        assertEquals("GOLD", MembershipTierPolicy.resolve(tiers, 50_000_000L).code());
        assertEquals("DIAMOND", MembershipTierPolicy.resolve(tiers, 150_000_000L).code());
    }

    @Test
    void appliesMultiplierFloor() {
        assertEquals(3L, MembershipTierPolicy.applyMultiplier(2L, new BigDecimal("1.50")));
        assertEquals(6L, MembershipTierPolicy.applyMultiplier(2L, new BigDecimal("3.00")));
        assertEquals(0L, MembershipTierPolicy.applyMultiplier(0L, new BigDecimal("3.00")));
    }
}
