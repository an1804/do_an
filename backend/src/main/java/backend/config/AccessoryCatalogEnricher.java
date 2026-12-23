package backend.config;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.catalog.adapter.out.persistence.entity.ProductSpecEntity;
import backend.catalog.adapter.out.persistence.repository.ProductJpaRepository;
import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;
import backend.catalog.domain.model.ProductStatus;
import backend.inventory.application.port.out.InventoryPort;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Ensures accessory subtype coverage (phone / laptop-PC) and seeds missing demo SKUs.
 * Idempotent on every boot.
 */
@Component
@Order(25)
public class AccessoryCatalogEnricher implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(AccessoryCatalogEnricher.class);
    private static final String TYPE_LABEL = "Loại phụ kiện";
    private static final String GROUP_LABEL = "Nhóm phụ kiện";
    private static final String COMPAT_LABEL = "Tương thích";
    private static final String MODEL_LABEL = "Mã model";

    private final CatalogPort catalogPort;
    private final ProductJpaRepository productJpaRepository;
    private final InventoryPort inventoryPort;
    private final String sellerEmail;

    public AccessoryCatalogEnricher(
            CatalogPort catalogPort,
            ProductJpaRepository productJpaRepository,
            InventoryPort inventoryPort,
            @Value("${app.seed.seller-email}") String sellerEmail
    ) {
        this.catalogPort = catalogPort;
        this.productJpaRepository = productJpaRepository;
        this.inventoryPort = inventoryPort;
        this.sellerEmail = sellerEmail;
    }

    @Override
    @Transactional
    public void run(String... args) {
        catalogPort.ensureCategory("accessory", "Phụ kiện");
        Long sellerId = catalogPort.findSellerIdByEmail(sellerEmail).orElse(null);
        if (sellerId == null) {
            return;
        }

        int inserted = 0;
        for (SeedAccessory seed : seeds()) {
            if (catalogPort.existsSlug(seed.slug())) {
                continue;
            }
            catalogPort.saveNew(new Product(
                    null,
                    seed.slug(),
                    seed.name(),
                    "accessory",
                    sellerId,
                    seed.price(),
                    seed.originalPrice(),
                    seed.image(),
                    seed.shortDescription(),
                    ProductStatus.ACTIVE,
                    seed.specs()
            ));
            inserted++;
        }

        int tagged = 0;
        for (ProductEntity product : productJpaRepository.findByCategorySlug("accessory")) {
            if (ensureTypeAndGroup(product) | ensureCompatFromName(product)) {
                productJpaRepository.save(product);
                tagged++;
            }
        }

        int modelTagged = 0;
        for (String deviceCategory : List.of("phone", "tablet", "laptop", "smartwatch")) {
            for (ProductEntity product : productJpaRepository.findByCategorySlug(deviceCategory)) {
                if (ensureModelKey(product)) {
                    productJpaRepository.save(product);
                    modelTagged++;
                }
            }
        }

        int variants = 0;
        for (Long productId : inventoryPort.listProductIdsWithoutVariants()) {
            ProductEntity product = productJpaRepository.findDetailedById(productId).orElse(null);
            if (product == null || product.getCategory() == null || !"accessory".equals(product.getCategory().getSlug())) {
                continue;
            }
            inventoryPort.saveVariant(productId, "Standard", "#1A1A1A", "Đen", 12, product.getPrice());
            variants++;
        }

        if (inserted > 0 || tagged > 0 || modelTagged > 0 || variants > 0) {
            log.info(
                    "Accessory enricher: inserted={}, tagged={}, modelTagged={}, variants={}",
                    inserted,
                    tagged,
                    modelTagged,
                    variants
            );
        }
    }

    /** Fill Tương thích for case-like accessories when missing (demo / legacy rows). */
    private boolean ensureCompatFromName(ProductEntity product) {
        String name = safe(product.getName());
        String lower = name.toLowerCase(Locale.ROOT);
        if (!lower.contains("ốp") && !lower.contains("op lung") && !lower.contains("op-lung")) {
            return false;
        }
        Map<String, String> byLabel = specMap(product);
        if (!safe(byLabel.get(COMPAT_LABEL)).isBlank()) {
            return false;
        }
        String compat = inferCompatLabel(name);
        if (compat.isBlank()) {
            return false;
        }
        byLabel.put(COMPAT_LABEL, compat);
        if (safe(byLabel.get(TYPE_LABEL)).isBlank()) {
            byLabel.put(TYPE_LABEL, "Ốp lưng");
        }
        if (safe(byLabel.get(GROUP_LABEL)).isBlank()) {
            byLabel.put(GROUP_LABEL, "Điện thoại");
        }
        rewriteSpecs(product, byLabel);
        return true;
    }

    private boolean ensureModelKey(ProductEntity product) {
        Map<String, String> byLabel = specMap(product);
        if (!safe(byLabel.get(MODEL_LABEL)).isBlank()) {
            return false;
        }
        String slug = safe(product.getSlug());
        if (slug.isBlank()) {
            return false;
        }
        String model = slug
                .replaceAll("(?i)-(?:128|256|512|1024|1)?(?:gb|tb)$", "")
                .replaceAll("-+$", "");
        if (model.isBlank()) {
            model = slug;
        }
        byLabel.put(MODEL_LABEL, model);
        rewriteSpecs(product, byLabel);
        return true;
    }

    private static Map<String, String> specMap(ProductEntity product) {
        Map<String, String> byLabel = new LinkedHashMap<>();
        List<ProductSpecEntity> specs = product.getSpecs() == null ? List.of() : product.getSpecs();
        for (ProductSpecEntity spec : specs) {
            if (spec.getLabel() != null && !spec.getLabel().isBlank()) {
                byLabel.put(spec.getLabel(), spec.getValue());
            }
        }
        return byLabel;
    }

    private void rewriteSpecs(ProductEntity product, Map<String, String> byLabel) {
        List<ProductSpecEntity> next = new ArrayList<>();
        int order = 0;
        for (String preferred : List.of(GROUP_LABEL, TYPE_LABEL, COMPAT_LABEL, MODEL_LABEL)) {
            if (byLabel.containsKey(preferred)) {
                next.add(specRow(product, preferred, byLabel.remove(preferred), order++));
            }
        }
        for (Map.Entry<String, String> entry : byLabel.entrySet()) {
            next.add(specRow(product, entry.getKey(), entry.getValue(), order++));
        }
        product.getSpecs().clear();
        product.getSpecs().addAll(next);
    }

    private static String inferCompatLabel(String name) {
        String trimmed = safe(name);
        String lower = trimmed.toLowerCase(Locale.ROOT);
        if (lower.contains("iphone 16 pro")) {
            return "iPhone 16 Pro, iphone-16-pro";
        }
        if (lower.contains("s25 ultra") || lower.contains("galaxy s25 ultra")) {
            return "Galaxy S25 Ultra, samsung-galaxy-s25-ultra";
        }
        if (lower.contains("iphone 16") && !lower.contains("pro")) {
            return "iPhone 16, iphone-16";
        }
        return "";
    }

    private boolean ensureTypeAndGroup(ProductEntity product) {
        String name = safe(product.getName()).toLowerCase(Locale.ROOT);
        String desc = safe(product.getShortDescription()).toLowerCase(Locale.ROOT);
        String hay = name + " " + desc;

        String type = inferType(hay);
        String group = inferGroup(hay, type);

        Map<String, String> byLabel = new LinkedHashMap<>();
        List<ProductSpecEntity> specs = product.getSpecs() == null ? List.of() : product.getSpecs();
        for (ProductSpecEntity spec : specs) {
            if (spec.getLabel() != null && !spec.getLabel().isBlank()) {
                byLabel.put(spec.getLabel(), spec.getValue());
            }
        }

        boolean changed = false;
        if (type != null && !type.equalsIgnoreCase(safe(byLabel.get(TYPE_LABEL)))) {
            byLabel.put(TYPE_LABEL, type);
            changed = true;
        }
        if (group != null && !group.equalsIgnoreCase(safe(byLabel.get(GROUP_LABEL)))) {
            // Keep existing explicit group unless missing/blank.
            if (safe(byLabel.get(GROUP_LABEL)).isBlank()) {
                byLabel.put(GROUP_LABEL, group);
                changed = true;
            }
        }
        if (!changed) {
            return false;
        }

        // Prefer putting group/type first.
        List<ProductSpecEntity> next = new ArrayList<>();
        int order = 0;
        if (byLabel.containsKey(GROUP_LABEL)) {
            next.add(specRow(product, GROUP_LABEL, byLabel.remove(GROUP_LABEL), order++));
        }
        if (byLabel.containsKey(TYPE_LABEL)) {
            next.add(specRow(product, TYPE_LABEL, byLabel.remove(TYPE_LABEL), order++));
        }
        for (Map.Entry<String, String> entry : byLabel.entrySet()) {
            next.add(specRow(product, entry.getKey(), entry.getValue(), order++));
        }
        product.getSpecs().clear();
        product.getSpecs().addAll(next);
        return true;
    }

    private static ProductSpecEntity specRow(ProductEntity product, String label, String value, int order) {
        ProductSpecEntity row = new ProductSpecEntity();
        row.setProduct(product);
        row.setLabel(label);
        row.setValue(value);
        row.setSortOrder(order);
        return row;
    }

    private static String inferType(String hay) {
        if (containsAny(hay, "sạc dự phòng", "power bank", "powerbank")) return "Sạc dự phòng";
        if (containsAny(hay, "dây sạc", "cáp sạc", "charging cable")) return "Dây sạc";
        if (containsAny(hay, "củ sạc", "adapter")) return "Củ sạc";
        if (containsAny(hay, "túi đựng", "túi laptop", "balo laptop", "laptop bag")) return "Túi đựng";
        if (containsAny(hay, "bàn phím", "keyboard")) return "Bàn phím";
        if (containsAny(hay, "chuột", "mouse", "mx master")) return "Chuột";
        if (containsAny(hay, "usb sandisk", "usb 64", "usb 128", "flash drive", "thumb drive")) return "USB";
        if (containsAny(hay, "tai nghe", "airpods", "buds", "headphone", "wh-1000")) return "Tai nghe";
        if (containsAny(hay, "ốp", "op lung", "op-lung")) return "Ốp lưng";
        return null;
    }

    private static String inferGroup(String hay, String type) {
        if ("Sạc dự phòng".equals(type) || "Củ sạc".equals(type) || "Dây sạc".equals(type)) return "Điện thoại";
        if ("Túi đựng".equals(type) || "Chuột".equals(type) || "Bàn phím".equals(type) || "USB".equals(type)) {
            return "Laptop";
        }
        if (containsAny(hay, "ốp", "iphone", "galaxy buds")) return "Điện thoại";
        if (containsAny(hay, "laptop", "pc", "logitech")) return "Laptop";
        return null;
    }

    private static boolean containsAny(String hay, String... needles) {
        for (String needle : needles) {
            if (hay.contains(needle)) return true;
        }
        return false;
    }

    private static String safe(String value) {
        return value == null ? "" : value.trim();
    }

    private static List<SeedAccessory> seeds() {
        return List.of(
                new SeedAccessory(
                        "op-lung-galaxy-s25-ultra",
                        "Ốp lưng silicon Galaxy S25 Ultra",
                        450_000L,
                        550_000L,
                        "/products/op-lung-iphone-16-pro.jpg",
                        "Ốp ôm máy S25 Ultra, chống bám vân tay, có gờ bảo vệ camera.",
                        List.of(
                                new ProductSpec(GROUP_LABEL, "Điện thoại"),
                                new ProductSpec(TYPE_LABEL, "Ốp lưng"),
                                new ProductSpec(COMPAT_LABEL, "Galaxy S25 Ultra, samsung-galaxy-s25-ultra"),
                                new ProductSpec("Chất liệu", "Silicon"),
                                new ProductSpec("Màu", "Đen")
                        )
                ),
                new SeedAccessory(
                        "sac-du-phong-20000mah",
                        "Sạc dự phòng 20000mAh 45W",
                        890_000L,
                        1_090_000L,
                        "/products/sac-du-phong-20000mah.jpg",
                        "Pin dự phòng dung lượng lớn, sạc nhanh USB-C PD.",
                        List.of(
                                new ProductSpec(GROUP_LABEL, "Điện thoại"),
                                new ProductSpec(TYPE_LABEL, "Sạc dự phòng"),
                                new ProductSpec("Dung lượng", "20000mAh"),
                                new ProductSpec("Công suất", "45W"),
                                new ProductSpec("Cổng", "USB-C + USB-A")
                        )
                ),
                new SeedAccessory(
                        "day-sac-usb-c-1m",
                        "Dây sạc USB-C 1m",
                        190_000L,
                        null,
                        "/products/day-sac-usb-c-1m.jpg",
                        "Cáp sạc USB-C bền, truyền dữ liệu nhanh.",
                        List.of(
                                new ProductSpec(GROUP_LABEL, "Điện thoại"),
                                new ProductSpec(TYPE_LABEL, "Dây sạc"),
                                new ProductSpec("Chiều dài", "1m"),
                                new ProductSpec("Chuẩn", "USB-C to USB-C"),
                                new ProductSpec("Công suất", "60W")
                        )
                ),
                new SeedAccessory(
                        "tui-dung-laptop-15",
                        "Túi đựng laptop 15 inch",
                        490_000L,
                        590_000L,
                        "/products/tui-dung-laptop-15.jpg",
                        "Túi chống sốc cho laptop / PC mang đi làm.",
                        List.of(
                                new ProductSpec(GROUP_LABEL, "Laptop"),
                                new ProductSpec(TYPE_LABEL, "Túi đựng"),
                                new ProductSpec("Kích thước", "15 inch"),
                                new ProductSpec("Chất liệu", "Polyester chống nước"),
                                new ProductSpec("Ngăn", "Laptop + phụ kiện")
                        )
                ),
                new SeedAccessory(
                        "ban-phim-logitech-k380",
                        "Bàn phím Logitech K380",
                        790_000L,
                        null,
                        "/products/ban-phim-logitech-k380.jpg",
                        "Bàn phím không dây đa thiết bị cho laptop và PC.",
                        List.of(
                                new ProductSpec(GROUP_LABEL, "Laptop"),
                                new ProductSpec(TYPE_LABEL, "Bàn phím"),
                                new ProductSpec("Kết nối", "Bluetooth"),
                                new ProductSpec("Pin", "Đến 2 năm"),
                                new ProductSpec("Hệ điều hành", "Windows, macOS, iPad")
                        )
                ),
                new SeedAccessory(
                        "usb-sandisk-64gb",
                        "USB SanDisk 64GB",
                        180_000L,
                        null,
                        "/products/usb-sandisk-64gb.jpg",
                        "USB 3.2 lưu trữ nhanh cho laptop và PC.",
                        List.of(
                                new ProductSpec(GROUP_LABEL, "Laptop"),
                                new ProductSpec(TYPE_LABEL, "USB"),
                                new ProductSpec("Dung lượng", "64GB"),
                                new ProductSpec("Chuẩn", "USB 3.2"),
                                new ProductSpec("Tốc độ", "Đọc đến 150MB/s")
                        )
                )
        );
    }

    private record SeedAccessory(
            String slug,
            String name,
            long price,
            Long originalPrice,
            String image,
            String shortDescription,
            List<ProductSpec> specs
    ) {
    }
}
