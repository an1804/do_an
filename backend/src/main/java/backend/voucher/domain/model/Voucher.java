package backend.voucher.domain.model;

import java.time.Instant;
import java.util.List;

public record Voucher(
        Long id,
        String code,
        String title,
        String description,
        DiscountType discountType,
        long discountValue,
        Long maxDiscount,
        long minOrderAmount,
        int totalQuantity,
        int remainingQuantity,
        Instant startsAt,
        Instant endsAt,
        boolean active,
        Instant createdAt,
        List<String> allowedTierCodes
) {
    public Voucher {
        allowedTierCodes = allowedTierCodes == null ? List.of() : List.copyOf(allowedTierCodes);
    }
}
