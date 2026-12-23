package backend.membership.adapter.in.web;

import backend.membership.adapter.in.web.dto.MembershipProfileResponse;
import backend.membership.adapter.in.web.dto.MembershipTierResponse;
import backend.membership.domain.model.MembershipProfile;
import backend.membership.domain.model.MembershipTier;

public final class MembershipWebMapper {

    private MembershipWebMapper() {
    }

    public static MembershipTierResponse toTierResponse(MembershipTier tier) {
        boolean vip = "VIP".equalsIgnoreCase(tier.badge() == null ? "" : tier.badge());
        return new MembershipTierResponse(
                tier.id(),
                tier.code(),
                tier.label(),
                tier.minLifetimeSpent(),
                tier.earnMultiplier(),
                tier.sortOrder(),
                tier.badge(),
                tier.active(),
                vip
        );
    }

    public static MembershipProfileResponse toProfileResponse(MembershipProfile profile) {
        return new MembershipProfileResponse(
                profile.accountId(),
                profile.fullName(),
                profile.email(),
                profile.phone(),
                profile.tierCode(),
                profile.tierLabel(),
                profile.badge(),
                profile.vip(),
                profile.lifetimeSpent(),
                profile.tierManualLocked(),
                profile.earnMultiplier()
        );
    }
}
