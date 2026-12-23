package backend.giftvoucher.domain.service;

import backend.catalog.domain.model.ProductSpec;

import java.util.List;
import java.util.Locale;

/**
 * Mirrors frontend {@code productBrand()} so gift campaigns match catalog brand filters.
 */
public final class ProductBrandResolver {

    private static final String BRAND_SPEC_LABEL = "thương hiệu";

    private ProductBrandResolver() {
    }

    public static String resolve(String category, String productName) {
        return resolve(category, productName, List.of());
    }

    public static String resolve(String category, String productName, List<ProductSpec> specs) {
        String cat = category == null ? "" : category.trim().toLowerCase(Locale.ROOT);
        String fromSpec = brandFromSpecs(specs, cat);
        if (!fromSpec.isBlank()) {
            return fromSpec;
        }
        String name = productName == null ? "" : productName.toLowerCase(Locale.ROOT);
        return switch (cat) {
            case "monitor" -> resolveMonitor(name);
            case "tablet" -> resolveTablet(name);
            case "laptop" -> resolveLaptop(name);
            case "phone", "smartwatch" -> resolvePhoneLike(name);
            case "accessory" -> resolveAccessory(name);
            default -> "other";
        };
    }

    private static String brandFromSpecs(List<ProductSpec> specs, String category) {
        if (specs == null || specs.isEmpty()) {
            return "";
        }
        for (ProductSpec spec : specs) {
            if (spec == null || spec.label() == null) {
                continue;
            }
            if (!BRAND_SPEC_LABEL.equalsIgnoreCase(spec.label().trim())) {
                continue;
            }
            String raw = spec.value() == null ? "" : spec.value().trim().toLowerCase(Locale.ROOT);
            if (raw.isBlank()) {
                return "";
            }
            if ("tablet".equals(category) && (raw.equals("apple") || raw.equals("iphone") || raw.equals("ipad"))) {
                return "ipad";
            }
            if ("laptop".equals(category) && (raw.equals("apple") || raw.equals("iphone") || raw.equals("macbook"))) {
                return "macbook";
            }
            if (raw.equals("apple") || raw.equals("iphone")) return "apple";
            if (raw.equals("ipad")) return "ipad";
            if (raw.equals("macbook")) return "macbook";
            if (raw.equals("samsung")) return "samsung";
            if (raw.equals("xiaomi")) return "xiaomi";
            if (raw.equals("oppo")) return "oppo";
            if (raw.equals("vivo")) return "vivo";
            if (raw.equals("realme")) return "realme";
            if (raw.equals("nokia")) return "nokia";
            if (raw.equals("asus")) return "asus";
            if (raw.equals("hp")) return "hp";
            if (raw.equals("dell")) return "dell";
            if (raw.equals("lenovo")) return "lenovo";
            if (raw.equals("acer")) return "acer";
            if (raw.equals("msi")) return "msi";
            if (raw.equals("gigabyte")) return "gigabyte";
            if (raw.equals("sony")) return "sony";
            if (raw.equals("logitech")) return "logitech";
            if (raw.equals("anker")) return "anker";
            if (raw.equals("baseus")) return "baseus";
            if (raw.equals("ugreen")) return "ugreen";
            if (raw.equals("sandisk")) return "sandisk";
            if (raw.equals("motorola")) return "motorola";
            if (raw.equals("honor")) return "honor";
            if (raw.equals("huawei")) return "huawei";
            if (raw.equals("kidcare")) return "kidcare";
            if (raw.equals("lg")) return "lg";
            if (raw.equals("tcl")) return "tcl";
            if (raw.matches("^[a-z0-9-]+$")) return raw;
            return "";
        }
        return "";
    }

    private static String resolveMonitor(String name) {
        if (containsAny(name, "samsung", "odyssey", "viewfinity")) return "samsung";
        if (name.contains("msi")) return "msi";
        if (containsAny(name, "asus", "tuf", "proart")) return "asus";
        if (name.contains("dell")) return "dell";
        if (name.contains("xiaomi")) return "xiaomi";
        return "other";
    }

    private static String resolveTablet(String name) {
        if (containsAny(name, "ipad", "apple")) return "ipad";
        if (containsAny(name, "samsung", "galaxy")) return "samsung";
        if (containsAny(name, "xiaomi", "redmi")) return "xiaomi";
        if (name.contains("oppo")) return "oppo";
        if (containsAny(name, "motorola", "moto")) return "motorola";
        if (name.contains("lenovo")) return "lenovo";
        if (name.contains("honor")) return "honor";
        return "other";
    }

    private static String resolveLaptop(String name) {
        if (containsAny(name, "macbook", "apple")) return "macbook";
        if (containsAny(name, "asus", "vivobook", "zenbook", "rog")) return "asus";
        if (containsAny(name, "hp", "pavilion", "victus")) return "hp";
        if (containsAny(name, "dell", "xps", "inspiron")) return "dell";
        if (containsAny(name, "lenovo", "ideapad", "legion")) return "lenovo";
        if (containsAny(name, "acer", "aspire", "nitro")) return "acer";
        if (name.contains("msi")) return "msi";
        if (containsAny(name, "gigabyte", "aorus")) return "gigabyte";
        return "other";
    }

    private static String resolvePhoneLike(String name) {
        if (containsAny(name, "iphone", "apple")) return "apple";
        if (containsAny(name, "samsung", "galaxy")) return "samsung";
        if (containsAny(name, "xiaomi", "redmi", "poco")) return "xiaomi";
        if (name.contains("oppo")) return "oppo";
        if (name.contains("huawei")) return "huawei";
        if (name.contains("kidcare") || name.contains("kid care")) return "kidcare";
        if (name.contains("vivo")) return "vivo";
        if (name.contains("realme")) return "realme";
        if (name.contains("nokia")) return "nokia";
        return "other";
    }

    private static String resolveAccessory(String name) {
        if (containsAny(name, "apple", "airpods", "magsafe", "iphone")) return "apple";
        if (containsAny(name, "samsung", "galaxy buds", "galaxy")) return "samsung";
        if (containsAny(name, "sony", "wh-1000", "wf-1000")) return "sony";
        if (containsAny(name, "logitech", "mx master")) return "logitech";
        if (containsAny(name, "xiaomi", "redmi")) return "xiaomi";
        if (name.contains("anker")) return "anker";
        if (name.contains("baseus")) return "baseus";
        if (name.contains("ugreen")) return "ugreen";
        if (name.contains("sandisk")) return "sandisk";
        return "other";
    }

    private static boolean containsAny(String haystack, String... needles) {
        for (String needle : needles) {
            if (haystack.contains(needle)) {
                return true;
            }
        }
        return false;
    }
}
