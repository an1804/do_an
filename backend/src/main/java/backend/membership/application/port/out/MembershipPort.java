package backend.membership.application.port.out;

import backend.membership.domain.model.MembershipProfile;
import backend.membership.domain.model.MembershipTier;

import java.util.List;
import java.util.Optional;

public interface MembershipPort {

    List<MembershipTier> listTiers();

    Optional<MembershipTier> findTierByCode(String code);

    MembershipTier saveTier(MembershipTier tier);

    Optional<MembershipProfile> findProfileByPhone(String phone);

    Optional<MembershipProfile> findProfileByEmail(String email);

    Optional<MembershipProfile> findProfileByAccountId(Long accountId);

    List<MembershipProfile> listProfiles(boolean vipOnly);

    void updateCustomerMembership(Long accountId, String tierCode, long lifetimeSpent, boolean manualLocked);
}
