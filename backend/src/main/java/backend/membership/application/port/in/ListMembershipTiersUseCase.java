package backend.membership.application.port.in;

import backend.membership.domain.model.MembershipTier;

import java.util.List;

public interface ListMembershipTiersUseCase {
    List<MembershipTier> list();
}
