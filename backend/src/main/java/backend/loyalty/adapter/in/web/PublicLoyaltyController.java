package backend.loyalty.adapter.in.web;

import backend.loyalty.adapter.in.web.dto.LoyaltySettingsResponse;
import backend.loyalty.application.port.in.GetLoyaltySettingsUseCase;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/loyalty")
public class PublicLoyaltyController {

    private final GetLoyaltySettingsUseCase getLoyaltySettingsUseCase;

    public PublicLoyaltyController(GetLoyaltySettingsUseCase getLoyaltySettingsUseCase) {
        this.getLoyaltySettingsUseCase = getLoyaltySettingsUseCase;
    }

    @GetMapping("/settings")
    public LoyaltySettingsResponse settings() {
        return LoyaltyWebMapper.toSettingsResponse(getLoyaltySettingsUseCase.get());
    }
}
