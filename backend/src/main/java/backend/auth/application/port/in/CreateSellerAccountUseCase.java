package backend.auth.application.port.in;

import backend.auth.application.port.in.command.CreateSellerAccountCommand;
import backend.auth.domain.model.SellerMembership;

public interface CreateSellerAccountUseCase {
    SellerMembership create(CreateSellerAccountCommand command);
}
