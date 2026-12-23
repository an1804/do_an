package backend.inventory.domain.service;

import java.util.Arrays;
import java.util.Locale;
import java.util.stream.Collectors;

/**
 * Builds a short human-readable SKU for tech variants (ROM / color).
 */
public final class VariantSkuPolicy {

    private VariantSkuPolicy() {
    }

    public static String build(String productSlug, String storage, String colorName, Long variantId) {
        String productPart = abbreviate(productSlug == null ? "" : productSlug.replace('-', ' '));
        if (productPart.isBlank()) {
            productPart = "SKU";
        }
        String storagePart = digitsOrToken(storage);
        String colorPart = abbreviate(colorName == null || colorName.isBlank() ? "STD" : colorName);
        String base = productPart + "-" + storagePart + "-" + colorPart;
        if (variantId == null) {
            return base;
        }
        return base + "-" + variantId;
    }

    private static String digitsOrToken(String storage) {
        if (storage == null || storage.isBlank()) {
            return "NA";
        }
        String digits = storage.replaceAll("[^0-9A-Za-z]", "").toUpperCase(Locale.ROOT);
        return digits.isBlank() ? "NA" : digits;
    }

    private static String abbreviate(String raw) {
        String normalized = raw == null ? "" : raw.trim().toLowerCase(Locale.ROOT)
                .replace('đ', 'd');
        if (normalized.isBlank()) {
            return "";
        }
        String[] parts = normalized.split("[^a-z0-9]+");
        String joined = Arrays.stream(parts)
                .filter(part -> !part.isBlank())
                .map(part -> part.length() <= 3 ? part : part.substring(0, 1))
                .collect(Collectors.joining())
                .toUpperCase(Locale.ROOT);
        if (joined.length() > 10) {
            return joined.substring(0, 10);
        }
        return joined;
    }
}
