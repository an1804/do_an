package backend.auth.adapter.in.web;

import backend.auth.adapter.in.web.dto.SellerStaffResponse;
import backend.auth.application.port.in.query.ListSellerStaffUseCase;
import backend.auth.domain.model.SellerMembership;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/staff")
public class SellerStaffController {

    private final ListSellerStaffUseCase listSellerStaffUseCase;

    public SellerStaffController(ListSellerStaffUseCase listSellerStaffUseCase) {
        this.listSellerStaffUseCase = listSellerStaffUseCase;
    }

    @GetMapping
    public List<SellerStaffResponse> list(Authentication authentication) {
        return listSellerStaffUseCase.list(authentication.getName()).stream()
                .map(SellerStaffController::toResponse)
                .toList();
    }

    private static SellerStaffResponse toResponse(SellerMembership member) {
        return SellerStaffResponse.builder()
                .email(member.email())
                .fullName(member.fullName())
                .staffRole(member.staffRole().name())
                .shopName(member.shopName())
                .build();
    }
}
