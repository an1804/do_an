package backend.loyalty.domain.model;

public record LoyaltyBalance(
        String phone,
        String email,
        String fullName,
        long points
) {
}
