package backend.catalog.domain.service;

import java.util.Locale;
import java.util.regex.Pattern;

/**
 * Pure catalog validation rules shared by create/update product flows.
 */
public final class ProductCatalogPolicy {

    private static final Pattern SLUG_PATTERN = Pattern.compile("^[a-z0-9]+(?:-[a-z0-9]+)*$");

    private ProductCatalogPolicy() {
    }

    public static String normalizeSlug(String slug) {
        if (slug == null || slug.isBlank()) {
            return null;
        }
        String value = slug.toLowerCase(Locale.ROOT).trim();
        return SLUG_PATTERN.matcher(value).matches() ? value : null;
    }

    public static boolean isValidPrice(Long price) {
        return price != null && price > 0;
    }

    public static Long normalizeOriginalPrice(Long originalPrice) {
        if (originalPrice == null || originalPrice <= 0) {
            return null;
        }
        return originalPrice;
    }
}
