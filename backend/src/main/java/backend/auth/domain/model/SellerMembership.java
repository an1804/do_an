package backend.auth.domain.model;

public record SellerMembership(
        Long sellerId,
        String shopName,
        SellerStaffRole staffRole,
        String email,
        String fullName
) {
}
