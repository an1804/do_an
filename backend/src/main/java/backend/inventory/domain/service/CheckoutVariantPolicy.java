package backend.inventory.domain.service;

import backend.inventory.domain.model.ProductVariant;

import java.util.List;
import java.util.Locale;
import java.util.Optional;

/**
 * Resolves an existing catalog variant for checkout.
 * Never creates stock: unmatched options must fail instead of inventing inventory.
 */
public final class CheckoutVariantPolicy {

    private CheckoutVariantPolicy() {
    }

    public static Optional<ProductVariant> resolve(
            List<ProductVariant> variants,
            String storage,
            String color,
            String colorName
    ) {
        if (variants == null || variants.isEmpty()) {
            return Optional.empty();
        }
        String wantStorage = norm(storage);
        String wantColor = norm(color);
        String wantColorName = norm(colorName);

        Optional<ProductVariant> exact = variants.stream()
                .filter(variant -> norm(variant.storage()).equals(wantStorage) && colorEquals(variant, wantColor))
                .findFirst();
        if (exact.isPresent()) {
            return exact;
        }

        if (!wantStorage.isBlank() && !wantColorName.isBlank()) {
            Optional<ProductVariant> byName = variants.stream()
                    .filter(variant -> norm(variant.storage()).equals(wantStorage)
                            && norm(variant.colorName()).equals(wantColorName))
                    .findFirst();
            if (byName.isPresent()) {
                return byName;
            }
        }

        // Legacy accessory carts may omit storage. Bind only when the remaining keys identify one SKU.
        if (wantStorage.isBlank()) {
            List<ProductVariant> colorMatches = variants.stream()
                    .filter(variant -> colorMatches(variant, wantColor, wantColorName))
                    .toList();
            if (colorMatches.size() == 1) {
                return Optional.of(colorMatches.get(0));
            }
            if (variants.size() == 1 && wantColor.isBlank() && wantColorName.isBlank()) {
                return Optional.of(variants.get(0));
            }
        }

        return Optional.empty();
    }

    private static boolean colorEquals(ProductVariant variant, String color) {
        return !color.isBlank() && norm(variant.color()).equals(color);
    }

    private static boolean colorMatches(ProductVariant variant, String color, String colorName) {
        if (colorEquals(variant, color)) {
            return true;
        }
        return !colorName.isBlank() && norm(variant.colorName()).equals(colorName);
    }

    private static String norm(String value) {
        return value == null ? "" : value.trim().toLowerCase(Locale.ROOT);
    }
}
