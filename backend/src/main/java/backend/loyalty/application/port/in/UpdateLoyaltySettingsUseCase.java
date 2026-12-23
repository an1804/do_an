package backend.loyalty.application.port.in;

import backend.loyalty.application.port.in.command.UpdateLoyaltySettingsCommand;
import backend.loyalty.domain.model.LoyaltySettings;

public interface UpdateLoyaltySettingsUseCase {
    LoyaltySettings update(UpdateLoyaltySettingsCommand command);
}
