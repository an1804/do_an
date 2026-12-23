package backend.voucher.adapter.in.web;

import backend.shared.exception.CatalogException;
import backend.voucher.adapter.in.web.dto.UpsertVoucherRequest;
import backend.voucher.adapter.in.web.dto.VoucherResponse;
import backend.voucher.application.port.in.command.UpsertVoucherCommand;
import backend.voucher.domain.model.DiscountType;
import backend.voucher.domain.model.Voucher;
import org.springframework.http.HttpStatus;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Locale;

final class VoucherWebMapper {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final DateTimeFormatter END_LABEL =
            DateTimeFormatter.ofPattern("dd/MM/yyyy").withZone(BUSINESS_ZONE);

    private VoucherWebMapper() {
    }

    static VoucherResponse toResponse(Voucher voucher) {
        return VoucherResponse.builder()
                .id(voucher.id())
                .code(voucher.code())
                .title(voucher.title())
                .description(voucher.description())
                .discountType(voucher.discountType().name())
                .discountValue(voucher.discountValue())
                .maxDiscount(voucher.maxDiscount())
                .minOrderAmount(voucher.minOrderAmount())
                .totalQuantity(voucher.totalQuantity())
                .remainingQuantity(voucher.remainingQuantity())
                .startsAt(instantToIso(voucher.startsAt()))
                .endsAt(instantToIso(voucher.endsAt()))
                .active(voucher.active())
                .createdAt(instantToIso(voucher.createdAt()))
                .summaryLabel(buildSummary(voucher))
                .allowedTierCodes(voucher.allowedTierCodes() == null ? List.of() : voucher.allowedTierCodes())
                .build();
    }

    static UpsertVoucherCommand toCommand(UpsertVoucherRequest request) {
        return new UpsertVoucherCommand(
                request.getCode(),
                request.getTitle(),
                request.getDescription(),
                request.getDiscountType(),
                request.getDiscountValue() == null ? 0L : request.getDiscountValue(),
                request.getMaxDiscount(),
                request.getMinOrderAmount() == null ? 0L : request.getMinOrderAmount(),
                request.getTotalQuantity() == null ? 0 : request.getTotalQuantity(),
                parseInstant(request.getStartsAt()),
                parseInstant(request.getEndsAt()),
                Boolean.TRUE.equals(request.getActive()),
                request.getAllowedTierCodes()
        );
    }

    private static String buildSummary(Voucher voucher) {
        String benefit;
        if (voucher.discountType() == DiscountType.PERCENT) {
            benefit = "Giảm " + voucher.discountValue() + "%";
            if (voucher.maxDiscount() != null) {
                benefit += " · tối đa " + formatVnd(voucher.maxDiscount());
            }
        } else {
            benefit = "Giảm " + formatVnd(voucher.discountValue());
        }
        StringBuilder sb = new StringBuilder(benefit);
        if (voucher.minOrderAmount() > 0) {
            sb.append(" · đơn từ ").append(formatVnd(voucher.minOrderAmount()));
        }
        sb.append(" · còn ").append(voucher.remainingQuantity()).append('/').append(voucher.totalQuantity());
        if (voucher.endsAt() != null) {
            sb.append(" · đến ").append(END_LABEL.format(voucher.endsAt()));
        }
        if (voucher.allowedTierCodes() != null && !voucher.allowedTierCodes().isEmpty()) {
            sb.append(" · hạng ").append(String.join("/", voucher.allowedTierCodes()));
        }
        return sb.toString();
    }

    private static String formatVnd(long amount) {
        return String.format(Locale.GERMAN, "%,d", amount).replace(',', '.') + "đ";
    }

    private static String instantToIso(Instant instant) {
        return instant == null ? null : instant.toString();
    }

    private static Instant parseInstant(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        String value = raw.trim();
        try {
            return Instant.parse(value);
        } catch (DateTimeParseException ignored) {
            // fall through
        }
        try {
            return LocalDateTime.parse(value).atZone(BUSINESS_ZONE).toInstant();
        } catch (DateTimeParseException ignored) {
            // fall through
        }
        try {
            return LocalDateTime.parse(value, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm"))
                    .atZone(BUSINESS_ZONE)
                    .toInstant();
        } catch (DateTimeParseException ex) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Thoi gian voucher khong hop le");
        }
    }
}
