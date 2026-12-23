package backend.auth.application.model;

public record AdminSellerAccount(
        Long accountId,
        String email,
        String fullName,
        String staffRole,
        String shopName,
        boolean enabled,
        Long storeId,
        String employeeCode
) {
}
