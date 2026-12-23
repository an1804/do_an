package backend.catalog.domain.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ProductCatalogPolicyTest {

    @Test
    void normalizeSlugAcceptsValidSlug() {
        assertEquals("iphone-16-pro", ProductCatalogPolicy.normalizeSlug("iPhone-16-Pro"));
    }

    @Test
    void normalizeSlugRejectsInvalidSlug() {
        assertNull(ProductCatalogPolicy.normalizeSlug("Bad Slug"));
        assertNull(ProductCatalogPolicy.normalizeSlug(""));
    }

    @Test
    void priceRules() {
        assertTrue(ProductCatalogPolicy.isValidPrice(1L));
        assertFalse(ProductCatalogPolicy.isValidPrice(0L));
        assertFalse(ProductCatalogPolicy.isValidPrice(null));
        assertEquals(100L, ProductCatalogPolicy.normalizeOriginalPrice(100L));
        assertNull(ProductCatalogPolicy.normalizeOriginalPrice(0L));
    }
}
