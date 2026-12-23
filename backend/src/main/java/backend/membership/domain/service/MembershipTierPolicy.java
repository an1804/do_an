package backend.membership.domain.service;

import backend.membership.domain.model.MembershipTier;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;

public final class MembershipTierPolicy {

    private MembershipTierPolicy() {
    }

    public static MembershipTier resolve(List<MembershipTier> tiers, long lifetimeSpent) {
        if (tiers == null || tiers.isEmpty()) {
            return defaultStandard();
        }
        return tiers.stream()
                .filter(MembershipTier::active)
                .filter(t -> lifetimeSpent >= t.minLifetimeSpent())
                .max(Comparator.comparingInt(MembershipTier::sortOrder)
                        .thenComparingLong(MembershipTier::minLifetimeSpent))
                .orElseGet(MembershipTierPolicy::defaultStandard);
    }

    public static MembershipTier higher(MembershipTier a, MembershipTier b) {
        if (a == null) return b;
        if (b == null) return a;
        return a.sortOrder() >= b.sortOrder() ? a : b;
    }

    public static long applyMultiplier(long basePoints, BigDecimal multiplier) {
        if (basePoints < 1) {
            return 0L;
        }
        BigDecimal m = multiplier == null || multiplier.signum() <= 0 ? BigDecimal.ONE : multiplier;
        return m.multiply(BigDecimal.valueOf(basePoints)).setScale(0, java.math.RoundingMode.DOWN).longValue();
    }

    public static MembershipTier defaultStandard() {
        return new MembershipTier(null, "STANDARD", "Đồng", 0L, BigDecimal.ONE, 0, "STANDARD", true);
    }
}
