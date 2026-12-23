package backend.membership.adapter.in.web;

import backend.membership.adapter.in.web.dto.MembershipProfileResponse;
import backend.membership.adapter.in.web.dto.MembershipTierResponse;
import backend.membership.adapter.in.web.dto.SetManualMembershipTierRequest;
import backend.membership.adapter.in.web.dto.UpdateMembershipTierRequest;
import backend.membership.application.port.in.ListMembershipProfilesUseCase;
import backend.membership.application.port.in.ListMembershipTiersUseCase;
import backend.membership.application.port.in.SetManualMembershipTierUseCase;
import backend.membership.application.port.in.UpdateMembershipTierUseCase;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/membership")
public class AdminMembershipController {

    private final ListMembershipTiersUseCase listMembershipTiersUseCase;
    private final UpdateMembershipTierUseCase updateMembershipTierUseCase;
    private final ListMembershipProfilesUseCase listMembershipProfilesUseCase;
    private final SetManualMembershipTierUseCase setManualMembershipTierUseCase;

    public AdminMembershipController(
            ListMembershipTiersUseCase listMembershipTiersUseCase,
            UpdateMembershipTierUseCase updateMembershipTierUseCase,
            ListMembershipProfilesUseCase listMembershipProfilesUseCase,
            SetManualMembershipTierUseCase setManualMembershipTierUseCase
    ) {
        this.listMembershipTiersUseCase = listMembershipTiersUseCase;
        this.updateMembershipTierUseCase = updateMembershipTierUseCase;
        this.listMembershipProfilesUseCase = listMembershipProfilesUseCase;
        this.setManualMembershipTierUseCase = setManualMembershipTierUseCase;
    }

    @GetMapping("/tiers")
    public List<MembershipTierResponse> tiers() {
        return listMembershipTiersUseCase.list().stream()
                .map(MembershipWebMapper::toTierResponse)
                .toList();
    }

    @PutMapping("/tiers/{id}")
    public MembershipTierResponse updateTier(
            @PathVariable Long id,
            @RequestBody @Valid UpdateMembershipTierRequest request
    ) {
        return MembershipWebMapper.toTierResponse(updateMembershipTierUseCase.update(
                id,
                request.label(),
                request.minLifetimeSpent(),
                request.earnMultiplier(),
                request.sortOrder(),
                request.badge(),
                request.active()
        ));
    }

    @GetMapping("/customers")
    public List<MembershipProfileResponse> customers(
            @RequestParam(required = false, defaultValue = "false") boolean vipOnly
    ) {
        return listMembershipProfilesUseCase.list(vipOnly).stream()
                .map(MembershipWebMapper::toProfileResponse)
                .toList();
    }

    @PutMapping("/customers/{accountId}/tier")
    public MembershipProfileResponse setTier(
            @PathVariable Long accountId,
            @RequestBody @Valid SetManualMembershipTierRequest request
    ) {
        return MembershipWebMapper.toProfileResponse(
                setManualMembershipTierUseCase.set(accountId, request.tierCode(), request.locked())
        );
    }
}
