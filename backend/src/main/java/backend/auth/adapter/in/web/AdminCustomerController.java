package backend.auth.adapter.in.web;

import backend.auth.application.model.AdminCustomerAccount;
import backend.auth.application.port.out.AuthAccountPort;
import backend.order.application.port.out.OrderPort;
import backend.shared.exception.AuthException;
import lombok.Builder;
import lombok.Getter;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/customers")
public class AdminCustomerController {

    private final AuthAccountPort authAccountPort;
    private final OrderPort orderPort;

    public AdminCustomerController(AuthAccountPort authAccountPort, OrderPort orderPort) {
        this.authAccountPort = authAccountPort;
        this.orderPort = orderPort;
    }

    @GetMapping
    public List<CustomerResponse> list() {
        return authAccountPort.listCustomers().stream()
                .map(this::toResponse)
                .toList();
    }

    @PutMapping("/{accountId}/enabled")
    public CustomerResponse setEnabled(
            @PathVariable Long accountId,
            @RequestBody Map<String, Boolean> body
    ) {
        Boolean enabled = body == null ? null : body.get("enabled");
        if (enabled == null) {
            throw new AuthException("Truong enabled bat buoc");
        }
        authAccountPort.setAccountEnabled(accountId, enabled);
        return authAccountPort.listCustomers().stream()
                .filter(c -> accountId.equals(c.accountId()))
                .findFirst()
                .map(this::toResponse)
                .orElseThrow(() -> new AuthException("Khong tim thay khach hang"));
    }

    private CustomerResponse toResponse(AdminCustomerAccount customer) {
        long spent = orderPort.sumCompletedTotalByPhone(customer.phone());
        return CustomerResponse.builder()
                .accountId(customer.accountId())
                .email(customer.email())
                .fullName(customer.fullName())
                .phone(customer.phone())
                .enabled(customer.enabled())
                .loyaltyPoints(customer.loyaltyPoints())
                .totalSpent(spent)
                .membershipTierCode(customer.membershipTierCode())
                .lifetimeSpent(customer.lifetimeSpent())
                .tierManualLocked(customer.tierManualLocked())
                .build();
    }

    @Getter
    @Builder
    public static class CustomerResponse {
        private Long accountId;
        private String email;
        private String fullName;
        private String phone;
        private boolean enabled;
        private long loyaltyPoints;
        private long totalSpent;
        private String membershipTierCode;
        private long lifetimeSpent;
        private boolean tierManualLocked;
    }
}
