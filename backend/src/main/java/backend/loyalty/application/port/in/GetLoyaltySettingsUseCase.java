package backend.loyalty.application.port.in;

import backend.loyalty.domain.model.LoyaltySettings;

public interface GetLoyaltySettingsUseCase {
    LoyaltySettings get();
}
