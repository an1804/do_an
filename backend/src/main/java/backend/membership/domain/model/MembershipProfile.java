package backend.membership.domain.model;

public record MembershipProfile(
        Long accountId,
        String fullName,
        String email,
        String phone,
        String tierCode,
        String tierLabel,
        String badge,
        long lifetimeSpent,
        boolean tierManualLocked,
        java.math.BigDecimal earnMultiplier
) {
    public boolean vip() {
        return "VIP".equalsIgnoreCase(badge == null ? "" : badge);
    }
}
