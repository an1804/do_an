package backend.membership.application.port.in;

import backend.membership.domain.model.MembershipTier;

import java.math.BigDecimal;

public interface UpdateMembershipTierUseCase {
    MembershipTier update(Long id, String label, long minLifetimeSpent, BigDecimal earnMultiplier, int sortOrder, String badge, boolean active);
}
