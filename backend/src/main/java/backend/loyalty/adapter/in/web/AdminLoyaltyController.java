package backend.loyalty.adapter.in.web;

import backend.loyalty.adapter.in.web.dto.LoyaltySettingsResponse;
import backend.loyalty.adapter.in.web.dto.UpdateLoyaltySettingsRequest;
import backend.loyalty.application.port.in.GetLoyaltySettingsUseCase;
import backend.loyalty.application.port.in.UpdateLoyaltySettingsUseCase;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/loyalty")
public class AdminLoyaltyController {

    private final GetLoyaltySettingsUseCase getLoyaltySettingsUseCase;
    private final UpdateLoyaltySettingsUseCase updateLoyaltySettingsUseCase;

    public AdminLoyaltyController(
            GetLoyaltySettingsUseCase getLoyaltySettingsUseCase,
            UpdateLoyaltySettingsUseCase updateLoyaltySettingsUseCase
    ) {
        this.getLoyaltySettingsUseCase = getLoyaltySettingsUseCase;
        this.updateLoyaltySettingsUseCase = updateLoyaltySettingsUseCase;
    }

    @GetMapping
    public LoyaltySettingsResponse get() {
        return LoyaltyWebMapper.toSettingsResponse(getLoyaltySettingsUseCase.get());
    }

    @PutMapping
    public LoyaltySettingsResponse update(@RequestBody @Valid UpdateLoyaltySettingsRequest request) {
        return LoyaltyWebMapper.toSettingsResponse(
                updateLoyaltySettingsUseCase.update(LoyaltyWebMapper.toCommand(request))
        );
    }
}
