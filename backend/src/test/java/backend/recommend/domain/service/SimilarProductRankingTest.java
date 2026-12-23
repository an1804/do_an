package backend.recommend.domain.service;

import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;
import backend.catalog.domain.model.ProductStatus;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SimilarProductRankingTest {

    @Test
    void prefersSamePhoneBandAndOtherBrands() {
        Product seed = phone(19L, "samsung-galaxy-a56", "Samsung Galaxy A56 5G 128GB", 8_990_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                seed,
                phone(17L, "iphone-16-128gb", "iPhone 16 128GB", 22_990_000),
                phone(18L, "oppo-reno13-256gb", "OPPO Reno13 5G 256GB", 10_990_000),
                phone(20L, "vivo-v40-256gb", "vivo V40 5G 256GB", 12_490_000),
                phone(3L, "xiaomi-15", "Xiaomi 15 256GB", 18_990_000),
                phone(2L, "samsung-galaxy-s25-ultra", "Samsung Galaxy S25 Ultra 256GB", 29_490_000)
        ), 8);

        assertEquals(List.of(18L, 20L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void phonesAboveThirtyStayInFlagshipBand() {
        Product seed = phone(1L, "iphone-17-pro-max", "iPhone 17 Pro Max", 34_191_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                phone(2L, "samsung-galaxy-s26-ultra-5g", "Samsung Galaxy S26 Ultra 5G", 31_972_000),
                phone(3L, "iphone-18-pro-max", "iPhone 18 Pro Max", 39_891_000),
                phone(4L, "samsung-galaxy-s25-ultra", "Samsung Galaxy S25 Ultra", 25_703_000),
                phone(5L, "iphone-16-pro", "iPhone 16 Pro", 23_391_000),
                phone(6L, "xiaomi-15", "Xiaomi 15", 18_990_000)
        ), 8);

        assertEquals(List.of(2L, 3L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void foldablePhonesOnlyRecommendEachOther() {
        Product seed = phone(1L, "iphone-duo", "iPhone Duo", 63_690_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                phone(2L, "samsung-galaxy-z-fold", "Samsung Galaxy Z Fold", 42_990_000),
                phone(3L, "iphone-18-pro-max", "iPhone 18 Pro Max", 39_891_000),
                phone(4L, "samsung-galaxy-s26-ultra-5g", "Samsung Galaxy S26 Ultra 5G", 31_972_000)
        ), 8);

        assertEquals(List.of(2L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void featurePhonesOnlyRecommendEachOther() {
        Product seed = featurePhone(1L, "nokia-105-4g", "Nokia 105 4G", 590_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                featurePhone(2L, "nokia-110-4g", "Nokia 110 4G", 690_000),
                phone(3L, "oppo-reno13-256gb", "OPPO Reno13 5G 256GB", 10_990_000),
                phone(4L, "samsung-galaxy-a57-5g", "Samsung Galaxy A57 5G", 11_601_000)
        ), 8);

        assertEquals(List.of(2L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void regularPhoneDoesNotRecommendFeaturePhone() {
        Product seed = phone(1L, "oppo-reno13-256gb", "OPPO Reno13 5G 256GB", 10_990_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                featurePhone(2L, "nokia-105-4g", "Nokia 105 4G", 590_000),
                phone(3L, "samsung-galaxy-a57-5g", "Samsung Galaxy A57 5G", 11_601_000),
                phone(4L, "vivo-v40-256gb", "vivo V40 5G 256GB", 12_490_000)
        ), 8);

        assertEquals(List.of(3L, 4L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void regularPhoneDoesNotRecommendFoldable() {
        Product seed = phone(1L, "iphone-17-pro-max", "iPhone 17 Pro Max", 34_191_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                phone(2L, "iphone-duo", "iPhone Duo", 63_690_000),
                phone(3L, "samsung-galaxy-s26-ultra-5g", "Samsung Galaxy S26 Ultra 5G", 31_972_000),
                phone(4L, "iphone-18-pro-max", "iPhone 18 Pro Max", 39_891_000)
        ), 8);

        assertEquals(List.of(3L, 4L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void keepsOneProductPerBrandBeforeRepeating() {
        Product seed = phone(1L, "samsung-galaxy-a56", "Samsung Galaxy A56", 8_990_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                phone(2L, "oppo-a", "OPPO A3", 8_000_000),
                phone(3L, "oppo-b", "OPPO Reno", 9_500_000),
                phone(4L, "vivo-v40", "vivo V40", 9_200_000)
        ), 8);

        assertEquals(List.of(4L, 3L, 2L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void usesNeighborBandOnlyWhenSameBandIsEmpty() {
        Product seed = phone(1L, "budget-phone", "Xiaomi Redmi 14C", 3_490_000);
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                phone(2L, "oppo-a", "OPPO A3", 4_290_000),
                phone(3L, "samsung-galaxy-a56", "Samsung Galaxy A56", 8_990_000)
        ), 8);

        assertEquals(List.of(2L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void accessoryStaysInSameSubtype() {
        Product seed = accessory(10L, "op-lung-iphone-16-pro", "Ốp lưng silicon iPhone 16 Pro", 390_000, "Ốp lưng");
        List<Product> ranked = SimilarProductRanking.rank(seed, List.of(
                accessory(11L, "op-lung-galaxy-s25-ultra", "Ốp lưng silicon Galaxy S25 Ultra", 450_000, "Ốp lưng"),
                accessory(7L, "airpods-pro-2", "AirPods Pro 2 USB-C", 5_990_000, "Tai nghe"),
                accessory(12L, "cu-sac-45w", "Củ sạc 45W", 490_000, "Củ sạc")
        ), 8);

        assertEquals(List.of(11L), ranked.stream().map(Product::id).toList());
    }

    @Test
    void emptyWhenNoCandidates() {
        Product seed = phone(1L, "a56", "Samsung Galaxy A56", 8_990_000);
        assertTrue(SimilarProductRanking.rank(seed, List.of(), 8).isEmpty());
        assertTrue(SimilarProductRanking.rank(null, List.of(seed), 8).isEmpty());
        assertTrue(SimilarProductRanking.rank(seed, List.of(seed), 0).isEmpty());
    }

    private static Product phone(Long id, String slug, String name, long price) {
        return new Product(id, slug, name, "phone", 1L, price, null, "/x.jpg", "desc", ProductStatus.ACTIVE, List.of());
    }

    private static Product featurePhone(Long id, String slug, String name, long price) {
        return new Product(
                id, slug, name, "phone", 1L, price, null, "/x.jpg", "desc", ProductStatus.ACTIVE,
                List.of(new ProductSpec("Loại sản phẩm", "Điện thoại phổ thông"))
        );
    }

    private static Product accessory(Long id, String slug, String name, long price, String type) {
        return new Product(
                id, slug, name, "accessory", 1L, price, null, "/x.jpg", "desc", ProductStatus.ACTIVE,
                List.of(new ProductSpec("Loại phụ kiện", type))
        );
    }
}
