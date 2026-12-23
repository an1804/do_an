package backend.auth.application.model;

public record AdminCustomerAccount(
        Long accountId,
        String email,
        String fullName,
        String phone,
        boolean enabled,
        long loyaltyPoints,
        String membershipTierCode,
        long lifetimeSpent,
        boolean tierManualLocked
) {
}
