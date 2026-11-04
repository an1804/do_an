package backend.auth.adapter.in.web;

import backend.auth.adapter.in.web.dto.CreateSellerAccountRequest;
import backend.auth.adapter.in.web.dto.SellerStaffResponse;
import backend.auth.application.port.in.CreateSellerAccountUseCase;
import backend.auth.application.port.in.ListSellerStaffUseCase;
import backend.auth.application.port.in.command.CreateSellerAccountCommand;
import backend.auth.domain.model.SellerMembership;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/staff")
public class SellerStaffController {

    private final ListSellerStaffUseCase listSellerStaffUseCase;
    private final CreateSellerAccountUseCase createSellerAccountUseCase;

    public SellerStaffController(
            ListSellerStaffUseCase listSellerStaffUseCase,
            CreateSellerAccountUseCase createSellerAccountUseCase
    ) {
        this.listSellerStaffUseCase = listSellerStaffUseCase;
        this.createSellerAccountUseCase = createSellerAccountUseCase;
    }

    @GetMapping
    public List<SellerStaffResponse> list(Authentication authentication) {
        return listSellerStaffUseCase.list(authentication.getName()).stream()
                .map(SellerStaffController::toResponse)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SellerStaffResponse create(
            Authentication authentication,
            @RequestBody @Valid CreateSellerAccountRequest request
    ) {
        return toResponse(createSellerAccountUseCase.create(new CreateSellerAccountCommand(
                authentication.getName(),
                request.getFullName(),
                request.getEmail(),
                request.getPassword()
        )));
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
