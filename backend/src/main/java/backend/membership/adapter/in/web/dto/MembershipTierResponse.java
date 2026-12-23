package backend.membership.adapter.in.web.dto;

import java.math.BigDecimal;

public record MembershipTierResponse(
        Long id,
        String code,
        String label,
        long minLifetimeSpent,
        BigDecimal earnMultiplier,
        int sortOrder,
        String badge,
        boolean active,
        boolean vip
) {
}
