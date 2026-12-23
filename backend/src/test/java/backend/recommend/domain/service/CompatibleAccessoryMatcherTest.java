package backend.recommend.domain.service;

import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;
import backend.catalog.domain.model.ProductStatus;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CompatibleAccessoryMatcherTest {

    @Test
    void matchesHumanReadableCompatAgainstPhoneSlug() {
        Product phone = device(1L, "iphone-16-pro-256gb", "iPhone 16 Pro 256GB", "phone", List.of());
        Product matchingCase = accessory(
                10L,
                "op-lung-iphone-16-pro",
                "Ốp lưng silicon iPhone 16 Pro",
                List.of(new ProductSpec(ProductModelKeys.COMPAT_SPEC_LABEL, "iPhone 16 Pro"))
        );
        Product otherCase = accessory(
                11L,
                "op-lung-galaxy-s25-ultra",
                "Ốp S25 Ultra",
                List.of(new ProductSpec(ProductModelKeys.COMPAT_SPEC_LABEL, "Galaxy S25 Ultra"))
        );

        List<Product> matched = CompatibleAccessoryMatcher.match(phone, List.of(matchingCase, otherCase), 8);
        assertEquals(1, matched.size());
        assertEquals(10L, matched.getFirst().id());
    }

    @Test
    void matchesExplicitModelKey() {
        Product phone = device(
                2L,
                "samsung-galaxy-s25-ultra",
                "Samsung Galaxy S25 Ultra 256GB",
                "phone",
                List.of(new ProductSpec(ProductModelKeys.MODEL_SPEC_LABEL, "galaxy-s25-ultra"))
        );
        Product cover = accessory(
                20L,
                "op-lung-s25-ultra",
                "Ốp lưng Galaxy S25 Ultra",
                List.of(new ProductSpec(ProductModelKeys.COMPAT_SPEC_LABEL, "galaxy-s25-ultra, samsung-galaxy-s25-ultra"))
        );

        List<Product> matched = CompatibleAccessoryMatcher.match(phone, List.of(cover), 8);
        assertEquals(1, matched.size());
        assertEquals(20L, matched.getFirst().id());
    }

    @Test
    void doesNotMatchShorterModelInsideLongerModel() {
        Product phone = device(4L, "iphone-16-128gb", "iPhone 16 128GB", "phone", List.of());
        Product proCase = accessory(
                50L,
                "op-lung-iphone-16-pro",
                "Ốp lưng iPhone 16 Pro",
                List.of(new ProductSpec(ProductModelKeys.COMPAT_SPEC_LABEL, "iPhone 16 Pro"))
        );
        assertTrue(CompatibleAccessoryMatcher.match(phone, List.of(proCase), 8).isEmpty());
    }

    @Test
    void ignoresAccessoriesWithoutCompatSpec() {
        Product phone = device(3L, "xiaomi-15", "Xiaomi 15", "phone", List.of());
        Product charger = accessory(30L, "cu-sac-45w", "Củ sạc 45W", List.of(
                new ProductSpec("Nhóm phụ kiện", "Điện thoại")
        ));
        assertTrue(CompatibleAccessoryMatcher.match(phone, List.of(charger), 8).isEmpty());
    }

    @Test
    void emptyWhenSeedIsNotADevice() {
        Product bag = accessory(40L, "tui-dung-laptop-15", "Túi laptop", List.of(
                new ProductSpec(ProductModelKeys.COMPAT_SPEC_LABEL, "macbook")
        ));
        Product seedAccessory = accessory(41L, "day-sac", "Dây sạc", List.of());
        assertTrue(CompatibleAccessoryMatcher.match(seedAccessory, List.of(bag), 8).isEmpty());
    }

    private static Product device(Long id, String slug, String name, String category, List<ProductSpec> specs) {
        return new Product(id, slug, name, category, 1L, 1_000_000L, null, "/x.jpg", "desc", ProductStatus.ACTIVE, specs);
    }

    private static Product accessory(Long id, String slug, String name, List<ProductSpec> specs) {
        return new Product(id, slug, name, "accessory", 1L, 100_000L, null, "/x.jpg", "desc", ProductStatus.ACTIVE, specs);
    }
}
