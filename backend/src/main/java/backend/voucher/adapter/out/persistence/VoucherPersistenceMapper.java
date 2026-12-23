package backend.voucher.adapter.out.persistence;

import backend.voucher.adapter.out.persistence.entity.VoucherEntity;
import backend.voucher.domain.model.DiscountType;
import backend.voucher.domain.model.Voucher;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;

final class VoucherPersistenceMapper {

    private VoucherPersistenceMapper() {
    }

    static Voucher toDomain(VoucherEntity entity) {
        return new Voucher(
                entity.getId(),
                entity.getCode(),
                entity.getTitle(),
                entity.getDescription() == null ? "" : entity.getDescription(),
                DiscountType.valueOf(entity.getDiscountType()),
                entity.getDiscountValue(),
                entity.getMaxDiscount(),
                entity.getMinOrderAmount(),
                entity.getTotalQuantity(),
                entity.getRemainingQuantity(),
                entity.getStartsAt(),
                entity.getEndsAt(),
                entity.isActive(),
                entity.getCreatedAt(),
                parseTierCodes(entity.getAllowedTierCodes())
        );
    }

    static void apply(VoucherEntity entity, Voucher voucher) {
        entity.setCode(voucher.code());
        entity.setTitle(voucher.title());
        entity.setDescription(voucher.description() == null ? "" : voucher.description());
        entity.setDiscountType(voucher.discountType().name());
        entity.setDiscountValue(voucher.discountValue());
        entity.setMaxDiscount(voucher.maxDiscount());
        entity.setMinOrderAmount(voucher.minOrderAmount());
        entity.setTotalQuantity(voucher.totalQuantity());
        entity.setRemainingQuantity(voucher.remainingQuantity());
        entity.setStartsAt(voucher.startsAt());
        entity.setEndsAt(voucher.endsAt());
        entity.setActive(voucher.active());
        entity.setAllowedTierCodes(joinTierCodes(voucher.allowedTierCodes()));
        if (entity.getCreatedAt() == null) {
            entity.setCreatedAt(voucher.createdAt() == null ? java.time.Instant.now() : voucher.createdAt());
        }
    }

    static List<String> parseTierCodes(String raw) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }
        return Arrays.stream(raw.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(s -> s.toUpperCase(Locale.ROOT))
                .distinct()
                .toList();
    }

    static String joinTierCodes(List<String> codes) {
        if (codes == null || codes.isEmpty()) {
            return null;
        }
        return String.join(",", codes.stream()
                .filter(s -> s != null && !s.isBlank())
                .map(s -> s.trim().toUpperCase(Locale.ROOT))
                .distinct()
                .toList());
    }
}
