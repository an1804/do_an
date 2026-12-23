package backend.membership.adapter.in.web;

import backend.membership.adapter.in.web.dto.MembershipProfileResponse;
import backend.membership.adapter.in.web.dto.MembershipTierResponse;
import backend.membership.application.port.in.ListMembershipProfilesUseCase;
import backend.membership.application.port.in.ListMembershipTiersUseCase;
import backend.membership.application.port.in.LookupMembershipByPhoneUseCase;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/membership")
public class SellerMembershipController {

    private final ListMembershipTiersUseCase listMembershipTiersUseCase;
    private final ListMembershipProfilesUseCase listMembershipProfilesUseCase;
    private final LookupMembershipByPhoneUseCase lookupMembershipByPhoneUseCase;

    public SellerMembershipController(
            ListMembershipTiersUseCase listMembershipTiersUseCase,
            ListMembershipProfilesUseCase listMembershipProfilesUseCase,
            LookupMembershipByPhoneUseCase lookupMembershipByPhoneUseCase
    ) {
        this.listMembershipTiersUseCase = listMembershipTiersUseCase;
        this.listMembershipProfilesUseCase = listMembershipProfilesUseCase;
        this.lookupMembershipByPhoneUseCase = lookupMembershipByPhoneUseCase;
    }

    @GetMapping("/tiers")
    public List<MembershipTierResponse> tiers() {
        return listMembershipTiersUseCase.list().stream()
                .map(MembershipWebMapper::toTierResponse)
                .toList();
    }

    @GetMapping("/customers")
    public List<MembershipProfileResponse> customers(
            @RequestParam(required = false, defaultValue = "true") boolean vipOnly
    ) {
        return listMembershipProfilesUseCase.list(vipOnly).stream()
                .map(MembershipWebMapper::toProfileResponse)
                .toList();
    }

    @GetMapping("/lookup")
    public MembershipProfileResponse lookup(@RequestParam String phone) {
        return lookupMembershipByPhoneUseCase.lookup(phone)
                .map(MembershipWebMapper::toProfileResponse)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay khach hang voi SĐT nay"));
    }
}
