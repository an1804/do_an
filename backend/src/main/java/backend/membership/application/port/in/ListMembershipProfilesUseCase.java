package backend.membership.application.port.in;

import backend.membership.domain.model.MembershipProfile;

import java.util.List;

public interface ListMembershipProfilesUseCase {
    List<MembershipProfile> list(boolean vipOnly);
}
