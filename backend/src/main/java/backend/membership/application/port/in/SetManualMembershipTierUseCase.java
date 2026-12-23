package backend.membership.application.port.in;

import backend.membership.domain.model.MembershipProfile;

public interface SetManualMembershipTierUseCase {
    MembershipProfile set(Long accountId, String tierCode, boolean locked);
}
