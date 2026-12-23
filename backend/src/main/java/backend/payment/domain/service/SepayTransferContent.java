package backend.payment.domain.service;

import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Transfer content for VietQR / SePay — keep short like band-room ({@code PAY...}).
 * TechStore uses the order code alone ({@code TSxxxx}) so banks are less likely to alter matching text.
 */
public final class SepayTransferContent {

    private static final Pattern ORDER_CODE = Pattern.compile("(TS[A-Z0-9]{6,})", Pattern.CASE_INSENSITIVE);

    private SepayTransferContent() {
    }

    /** Content embedded in VietQR {@code addInfo} — order code only. */
    public static String forOrder(String orderCode) {
        String code = orderCode == null ? "" : orderCode.trim().toUpperCase(Locale.ROOT);
        return code;
    }

    /** Extract order code from SePay transfer description / content (supports legacy phrase). */
    public static String extractOrderCode(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        Matcher matcher = ORDER_CODE.matcher(raw);
        if (matcher.find()) {
            return matcher.group(1).toUpperCase(Locale.ROOT);
        }
        String normalized = raw.trim().toUpperCase(Locale.ROOT);
        if (normalized.matches("TS[A-Z0-9]{6,}")) {
            return normalized;
        }
        return null;
    }
}
