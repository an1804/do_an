package backend.voucher.domain.service;

import backend.voucher.domain.model.DiscountType;
import backend.voucher.domain.model.Voucher;

import java.time.Instant;
import java.util.Locale;

public final class VoucherDiscountPolicy {

    private VoucherDiscountPolicy() {
    }

    /** Empty allowed list = mọi hạng. */
    public static boolean isTierAllowed(Voucher voucher, String tierCode) {
        if (voucher == null) {
            return false;
        }
        if (voucher.allowedTierCodes() == null || voucher.allowedTierCodes().isEmpty()) {
            return true;
        }
        String code = tierCode == null || tierCode.isBlank()
                ? "STANDARD"
                : tierCode.trim().toUpperCase(Locale.ROOT);
        return voucher.allowedTierCodes().stream()
                .anyMatch(allowed -> allowed != null && allowed.equalsIgnoreCase(code));
    }

    public static boolean isCurrentlyActive(Voucher voucher, Instant now) {
        if (voucher == null || !voucher.active()) {
            return false;
        }
        if (voucher.remainingQuantity() < 1) {
            return false;
        }
        Instant anchor = now == null ? Instant.now() : now;
        if (voucher.startsAt() != null && anchor.isBefore(voucher.startsAt())) {
            return false;
        }
        if (voucher.endsAt() != null && anchor.isAfter(voucher.endsAt())) {
            return false;
        }
        return true;
    }

    public static long calculateDiscount(Voucher voucher, long subtotal) {
        if (voucher == null || subtotal < voucher.minOrderAmount()) {
            return 0L;
        }
        if (voucher.discountType() == DiscountType.PERCENT) {
            long raw = Math.round(subtotal * (voucher.discountValue() / 100.0));
            if (voucher.maxDiscount() != null) {
                raw = Math.min(raw, voucher.maxDiscount());
            }
            return Math.max(0L, Math.min(raw, subtotal));
        }
        return Math.max(0L, Math.min(voucher.discountValue(), subtotal));
    }
}
