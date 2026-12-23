package backend.inventory.domain.service;

import backend.inventory.domain.model.ProductVariant;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CheckoutVariantPolicyTest {

    @Test
    void prefersExactStorageAndColor() {
        ProductVariant exact = variant(1L, "256 GB", "#6B1C2A", "Đỏ Burgundy", 4);
        ProductVariant other = variant(2L, "8 GB", "#1A1A1A", "Đen", 9);
        var resolved = CheckoutVariantPolicy.resolve(List.of(exact, other), "256 GB", "#6B1C2A", "Đỏ Burgundy");
        assertEquals(1L, resolved.orElseThrow().id());
    }

    @Test
    void rejectsDifferentStorageEvenWhenColorMatches() {
        ProductVariant black = variant(3L, "12 GB", "#1A1A1A", "Đen", 5);
        ProductVariant silver = variant(4L, "12 GB", "#C0C0C0", "Bạc", 8);
        assertTrue(CheckoutVariantPolicy.resolve(List.of(black, silver), "256 GB", "#1A1A1A", "Đen").isEmpty());
    }

    @Test
    void rejectsUnknownStorageAndColorInsteadOfBindingAnySku() {
        ProductVariant black = variant(5L, "8 GB", "#1A1A1A", "Đen", 5);
        ProductVariant silver = variant(6L, "8 GB", "#C0C0C0", "Bạc", 9);
        assertTrue(CheckoutVariantPolicy.resolve(List.of(black, silver), "256 GB", "#6B1C2A", "Đỏ Burgundy").isEmpty());
        assertTrue(CheckoutVariantPolicy.resolve(List.of(), "512 GB", "#FF00FF", "Hồng").isEmpty());
    }

    @Test
    void rejectsMissingColorWhenStorageExists() {
        ProductVariant black = variant(7L, "256 GB", "#1A1A1A", "Đen", 5);
        ProductVariant silver = variant(8L, "256 GB", "#C0C0C0", "Bạc", 4);
        assertTrue(CheckoutVariantPolicy.resolve(List.of(black, silver), "256 GB", "#FF00FF", "Hồng").isEmpty());
    }

    @Test
    void matchesAccessoryWhenStorageIsBlankAndColorIsUnique() {
        ProductVariant black = variant(9L, "128 GB", "#1A1A1A", "Đen", 3);
        var resolved = CheckoutVariantPolicy.resolve(List.of(black), "", "#1A1A1A", "Đen");
        assertEquals(9L, resolved.orElseThrow().id());
    }

    private static ProductVariant variant(Long id, String storage, String color, String colorName, int stock) {
        return new ProductVariant(id, 10L, "Phone", "phone", "/x.jpg", "phone", storage, color, colorName, stock, 1_000_000L, null, null);
    }
}
