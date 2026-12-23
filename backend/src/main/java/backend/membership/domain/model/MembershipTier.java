package backend.membership.domain.model;

import java.math.BigDecimal;

public record MembershipTier(
        Long id,
        String code,
        String label,
        long minLifetimeSpent,
        BigDecimal earnMultiplier,
        int sortOrder,
        String badge,
        boolean active
) {
}
