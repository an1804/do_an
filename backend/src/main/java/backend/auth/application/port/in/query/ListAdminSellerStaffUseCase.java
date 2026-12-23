package backend.auth.application.port.in.query;

import backend.auth.domain.model.SellerMembership;

import java.util.List;

public interface ListAdminSellerStaffUseCase {
    List<SellerMembership> listAll();
}
