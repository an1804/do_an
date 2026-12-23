package backend.membership.application.port.in;

import backend.membership.domain.model.MembershipProfile;

import java.util.Optional;

public interface LookupMembershipByPhoneUseCase {
    Optional<MembershipProfile> lookup(String phone);
}
