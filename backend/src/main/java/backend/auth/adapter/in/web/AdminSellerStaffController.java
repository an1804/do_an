package backend.auth.adapter.in.web;

import backend.auth.adapter.in.web.dto.CreateSellerAccountRequest;
import backend.auth.adapter.in.web.dto.SellerStaffResponse;
import backend.auth.adapter.in.web.dto.UpdateSellerAccountRequest;
import backend.auth.application.model.AdminSellerAccount;
import backend.auth.application.port.in.CreateSellerAccountUseCase;
import backend.auth.application.port.in.command.CreateSellerAccountCommand;
import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.SellerMembership;
import backend.catalog.application.port.out.CatalogPort;
import backend.shared.exception.AuthException;
import backend.store.application.port.out.StorePort;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/admin/seller-accounts")
public class AdminSellerStaffController {

    private final CreateSellerAccountUseCase createSellerAccountUseCase;
    private final AuthAccountPort authAccountPort;
    private final CatalogPort catalogPort;
    private final StorePort storePort;
    private final String shopOwnerEmail;

    public AdminSellerStaffController(
            CreateSellerAccountUseCase createSellerAccountUseCase,
            AuthAccountPort authAccountPort,
            CatalogPort catalogPort,
            StorePort storePort,
            @Value("${app.seed.seller-email}") String shopOwnerEmail
    ) {
        this.createSellerAccountUseCase = createSellerAccountUseCase;
        this.authAccountPort = authAccountPort;
        this.catalogPort = catalogPort;
        this.storePort = storePort;
        this.shopOwnerEmail = shopOwnerEmail;
    }

    @GetMapping
    public List<SellerStaffResponse> list() {
        return authAccountPort.listSellerAccounts(requireShopSellerId()).stream()
                .map(this::toResponse)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SellerStaffResponse create(@RequestBody @Valid CreateSellerAccountRequest request) {
        SellerMembership created = createSellerAccountUseCase.create(new CreateSellerAccountCommand(
                request.getFullName(),
                request.getEmail(),
                request.getPassword(),
                request.getEmployeeCode()
        ));
        return authAccountPort.listSellerAccounts(requireShopSellerId()).stream()
                .filter(s -> created.email().equalsIgnoreCase(s.email()))
                .findFirst()
                .map(this::toResponse)
                .orElseGet(() -> SellerStaffResponse.builder()
                        .email(created.email())
                        .fullName(created.fullName())
                        .staffRole(created.staffRole().name())
                        .shopName(created.shopName())
                        .enabled(true)
                        .employeeCode(request.getEmployeeCode())
                        .build());
    }

    @PutMapping("/{accountId}")
    public SellerStaffResponse update(
            @PathVariable Long accountId,
            @RequestBody UpdateSellerAccountRequest request
    ) {
        if (request.getEnabled() != null) {
            authAccountPort.setAccountEnabled(accountId, request.getEnabled());
        }
        if (request.getStoreId() != null) {
            storePort.findById(request.getStoreId())
                    .orElseThrow(() -> new AuthException("Khong tim thay cua hang"));
            authAccountPort.updateSellerStaffStore(accountId, request.getStoreId());
        }
        return authAccountPort.listSellerAccounts(requireShopSellerId()).stream()
                .filter(s -> accountId.equals(s.accountId()))
                .findFirst()
                .map(this::toResponse)
                .orElseThrow(() -> new AuthException("Khong tim thay tai khoan seller"));
    }

    private SellerStaffResponse toResponse(AdminSellerAccount member) {
        String storeName = null;
        if (member.storeId() != null) {
            storeName = storePort.findById(member.storeId()).map(s -> s.name()).orElse(null);
        }
        return SellerStaffResponse.builder()
                .accountId(member.accountId())
                .email(member.email())
                .fullName(member.fullName())
                .staffRole(member.staffRole())
                .shopName(member.shopName())
                .enabled(member.enabled())
                .storeId(member.storeId())
                .storeName(storeName)
                .employeeCode(member.employeeCode())
                .build();
    }

    private Long requireShopSellerId() {
        String email = shopOwnerEmail == null ? "" : shopOwnerEmail.toLowerCase(Locale.ROOT);
        return catalogPort.findSellerIdByEmail(email)
                .orElseThrow(() -> new AuthException("Chua cau hinh shop ban hang"));
    }
}
