package backend.loyalty.adapter.in.web;

import backend.loyalty.adapter.in.web.dto.CustomerLoyaltyResponse;
import backend.loyalty.application.port.in.GetCustomerLoyaltyUseCase;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/customer/loyalty")
public class CustomerLoyaltyController {

    private final GetCustomerLoyaltyUseCase getCustomerLoyaltyUseCase;

    public CustomerLoyaltyController(GetCustomerLoyaltyUseCase getCustomerLoyaltyUseCase) {
        this.getCustomerLoyaltyUseCase = getCustomerLoyaltyUseCase;
    }

    @GetMapping
    public CustomerLoyaltyResponse get(Authentication authentication) {
        return LoyaltyWebMapper.toCustomerResponse(getCustomerLoyaltyUseCase.getForEmail(authentication.getName()));
    }
}
