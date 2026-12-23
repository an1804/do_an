package backend.loyalty.application.port.in;

import backend.loyalty.domain.model.LoyaltySettings;

import java.math.BigDecimal;

public interface GetCustomerLoyaltyUseCase {
    record CustomerLoyaltyView(
            LoyaltySettings settings,
            long points,
            long redeemableVnd,
            String membershipTierCode,
            String membershipTierLabel,
            String membershipBadge,
            boolean vip,
            BigDecimal earnMultiplier,
            long lifetimeSpent
    ) {
    }

    CustomerLoyaltyView getForEmail(String email);
}
