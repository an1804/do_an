package backend.membership.adapter.in.web.dto;

import java.math.BigDecimal;

public record MembershipProfileResponse(
        Long accountId,
        String fullName,
        String email,
        String phone,
        String tierCode,
        String tierLabel,
        String badge,
        boolean vip,
        long lifetimeSpent,
        boolean tierManualLocked,
        BigDecimal earnMultiplier
) {
}
