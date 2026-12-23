package backend.voucher.application.port.in.command;

import java.time.Instant;
import java.util.List;

public record UpsertVoucherCommand(
        String code,
        String title,
        String description,
        String discountType,
        long discountValue,
        Long maxDiscount,
        long minOrderAmount,
        int totalQuantity,
        Instant startsAt,
        Instant endsAt,
        boolean active,
        List<String> allowedTierCodes
) {
}
