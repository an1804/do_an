package backend.config;

import backend.voucher.application.port.out.VoucherPort;
import backend.voucher.domain.model.DiscountType;
import backend.voucher.domain.model.Voucher;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;

@Component
@Order(4)
public class VoucherSeeder implements CommandLineRunner {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private final VoucherPort voucherPort;

    public VoucherSeeder(VoucherPort voucherPort) {
        this.voucherPort = voucherPort;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seed("TECH100K", "Giảm 100.000đ", "Đơn từ 5 triệu", DiscountType.FIXED, 100_000L, null, 5_000_000L, 100);
        seed("TECH50K", "Giảm 50.000đ", "Đơn từ 2 triệu", DiscountType.FIXED, 50_000L, null, 2_000_000L, 200);
        seed("TECH10", "Giảm 10%", "Tối đa 300.000đ · đơn từ 1 triệu", DiscountType.PERCENT, 10L, 300_000L, 1_000_000L, 150);
        backfillMissingQuantity("TECH100K", 100);
        backfillMissingQuantity("TECH50K", 200);
        backfillMissingQuantity("TECH10", 150);
    }

    private void backfillMissingQuantity(String code, int quantity) {
        voucherPort.findByCode(code).ifPresent(existing -> {
            if (existing.totalQuantity() > 0) {
                return;
            }
            voucherPort.save(new Voucher(
                    existing.id(),
                    existing.code(),
                    existing.title(),
                    existing.description(),
                    existing.discountType(),
                    existing.discountValue(),
                    existing.maxDiscount(),
                    existing.minOrderAmount(),
                    quantity,
                    quantity,
                    existing.startsAt(),
                    existing.endsAt(),
                    existing.active(),
                    existing.createdAt(),
                    existing.allowedTierCodes()
            ));
        });
    }

    private void seed(
            String code,
            String title,
            String description,
            DiscountType type,
            long discountValue,
            Long maxDiscount,
            long minOrderAmount,
            int quantity
    ) {
        if (voucherPort.existsByCode(code)) {
            return;
        }
        Instant endsAt = LocalDateTime.of(2026, 12, 31, 23, 59, 59)
                .atZone(BUSINESS_ZONE)
                .toInstant();
        voucherPort.save(new Voucher(
                null,
                code,
                title,
                description,
                type,
                discountValue,
                maxDiscount,
                minOrderAmount,
                quantity,
                quantity,
                null,
                endsAt,
                true,
                Instant.now(),
                java.util.List.of()
        ));
    }
}
