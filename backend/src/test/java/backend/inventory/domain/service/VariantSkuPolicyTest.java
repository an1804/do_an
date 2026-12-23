package backend.inventory.domain.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertTrue;

class VariantSkuPolicyTest {

    @Test
    void buildsReadableSkuFromSlugStorageAndColor() {
        String sku = VariantSkuPolicy.build("iphone-16-pro-max", "256GB", "Titan Tu Nhien", 42L);
        assertTrue(sku.contains("256"));
        assertTrue(sku.endsWith("-42"));
        assertTrue(sku.length() > 8);
    }
}
