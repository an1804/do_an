package backend.recommend.domain.service;

import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;

import java.text.Normalizer;
import java.util.List;
import java.util.Locale;

/**
 * Brand / accessory-type / laptop-type hints used to diversify similar products.
 */
public final class SimilarProductProfile {

    private SimilarProductProfile() {
    }

    public static String brandKey(Product product) {
        if (product == null) {
            return "other";
        }
        String fromSpec = fold(specValue(product.specs(), "Thương hiệu"));
        String category = fold(product.category());
        if (!fromSpec.isBlank()) {
            if ("tablet".equals(category) && isApple(fromSpec)) {
                return "ipad";
            }
            if ("laptop".equals(category) && isApple(fromSpec)) {
                return "macbook";
            }
            if (isApple(fromSpec)) {
                return "apple";
            }
            return fromSpec.replace(' ', '-');
        }
        return inferBrand(category, fold(product.name()));
    }

    public static String accessorySubtype(Product product) {
        if (product == null) {
            return "";
        }
        String loai = fold(specValue(product.specs(), "Loại phụ kiện"));
        if (!loai.isBlank()) {
            String fromLoai = subtypeFromText(loai);
            if (!fromLoai.isBlank()) {
                return fromLoai;
            }
        }
        String hay = fold(product.name() + " " + product.shortDescription() + " " + specsText(product.specs()));
        return subtypeFromText(hay);
    }

    public static boolean foldablePhone(Product product) {
        if (product == null || !"phone".equals(fold(product.category()))) {
            return false;
        }
        String type = fold(specValue(product.specs(), "Loại sản phẩm"));
        if (type.contains("gap") || type.contains("fold")) {
            return true;
        }
        String series = fold(specValue(product.specs(), "Series"));
        if (containsAny(series, "iphone-duo", "galaxy-z", "find-n")) {
            return true;
        }
        String hay = fold(safe(product.slug()) + " " + safe(product.name()) + " " + safe(product.shortDescription()));
        if (containsAny(hay, "fold", "flip", "duo", "find n", "gap")) {
            return true;
        }
        return screenInches(product) >= 7.6;
    }

    public static boolean featurePhone(Product product) {
        if (product == null || !"phone".equals(fold(product.category()))) {
            return false;
        }
        if (foldablePhone(product)) {
            return false;
        }
        String type = fold(specValue(product.specs(), "Loại sản phẩm"));
        if (type.contains("pho thong") || type.contains("feature")) {
            return true;
        }
        if (!type.isBlank()) {
            return false;
        }
        double inches = screenInches(product);
        return inches > 0 && inches < 4;
    }

    public static String laptopType(Product product) {
        if (product == null) {
            return "office";
        }
        String brand = brandKey(product);
        String hay = fold(product.name() + " " + product.shortDescription() + " " + specsText(product.specs()));
        if ("macbook".equals(brand) || hay.contains("macbook")) {
            return "macbook";
        }
        if (containsAny(hay, "rtx", "gtx", "rog", "tuf", "victus", "legion", "nitro", "gaming", "thin 15", "g6")) {
            return "gaming";
        }
        return "office";
    }

    static String specValue(List<ProductSpec> specs, String label) {
        if (specs == null || label == null) {
            return "";
        }
        String want = fold(label);
        for (ProductSpec spec : specs) {
            if (spec == null || spec.label() == null) {
                continue;
            }
            if (fold(spec.label()).equals(want)) {
                return spec.value() == null ? "" : spec.value().trim();
            }
        }
        return "";
    }

    static String fold(String raw) {
        if (raw == null || raw.isBlank()) {
            return "";
        }
        String folded = Normalizer.normalize(raw.trim(), Normalizer.Form.NFD).replaceAll("\\p{M}+", "");
        return folded.toLowerCase(Locale.ROOT);
    }

    private static String inferBrand(String category, String name) {
        if ("monitor".equals(category)) {
            if (containsAny(name, "samsung", "odyssey", "viewfinity")) return "samsung";
            if (name.contains("msi")) return "msi";
            if (containsAny(name, "asus", "tuf", "proart")) return "asus";
            if (name.contains("dell")) return "dell";
            if (name.contains("xiaomi")) return "xiaomi";
            return "other";
        }
        if ("tablet".equals(category)) {
            if (containsAny(name, "ipad", "apple")) return "ipad";
            if (containsAny(name, "samsung", "galaxy")) return "samsung";
            if (containsAny(name, "xiaomi", "redmi")) return "xiaomi";
            if (name.contains("oppo")) return "oppo";
            if (containsAny(name, "motorola", "moto")) return "motorola";
            if (name.contains("lenovo")) return "lenovo";
            if (name.contains("honor")) return "honor";
            return "other";
        }
        if ("laptop".equals(category)) {
            if (containsAny(name, "macbook", "apple")) return "macbook";
            if (containsAny(name, "asus", "vivobook", "zenbook", "rog")) return "asus";
            if (containsAny(name, "hp", "pavilion", "victus")) return "hp";
            if (containsAny(name, "dell", "xps", "inspiron")) return "dell";
            if (containsAny(name, "lenovo", "ideapad", "legion")) return "lenovo";
            if (containsAny(name, "acer", "aspire", "nitro")) return "acer";
            if (name.contains("msi")) return "msi";
            if (name.contains("gigabyte")) return "gigabyte";
            return "other";
        }
        if ("accessory".equals(category)) {
            if (containsAny(name, "airpods", "iphone", "apple", "op lung")) return "apple";
            if (containsAny(name, "samsung", "galaxy", "buds")) return "samsung";
            if (name.contains("sony")) return "sony";
            if (containsAny(name, "logitech", "mx master")) return "logitech";
            if (containsAny(name, "xiaomi", "redmi")) return "xiaomi";
            if (name.contains("anker")) return "anker";
            if (name.contains("baseus")) return "baseus";
            if (name.contains("ugreen")) return "ugreen";
            if (name.contains("sandisk")) return "sandisk";
            return "other";
        }
        if ("smartwatch".equals(category)) {
            if (containsAny(name, "apple", "iphone")) return "apple";
            if (containsAny(name, "samsung", "galaxy")) return "samsung";
            if (containsAny(name, "xiaomi", "redmi")) return "xiaomi";
            if (name.contains("oppo")) return "oppo";
            if (name.contains("huawei")) return "huawei";
            if (containsAny(name, "kidcare", "kid care")) return "kidcare";
            if (name.contains("realme")) return "realme";
            return "other";
        }
        if (containsAny(name, "iphone", "apple")) return "apple";
        if (containsAny(name, "samsung", "galaxy")) return "samsung";
        if (name.contains("xiaomi")) return "xiaomi";
        if (name.contains("oppo")) return "oppo";
        if (name.contains("vivo")) return "vivo";
        if (name.contains("realme")) return "realme";
        if (name.contains("nokia")) return "nokia";
        return "other";
    }

    private static String subtypeFromText(String text) {
        if (text == null || text.isBlank()) {
            return "";
        }
        if (containsAny(text, "op lung", "op silicon", "case")) return "case";
        if (containsAny(text, "sac du phong", "power bank", "powerbank")) return "powerbank";
        if (containsAny(text, "day sac", "cap sac", "charging cable", "lightning cable")) return "cable";
        if (containsAny(text, "cu sac", "adapter sac", "wall charger", "charger")) return "charger";
        if (containsAny(text, "tui dung", "tui laptop", "balo laptop", "laptop bag", "sleeve laptop")) return "bag";
        if (containsAny(text, "ban phim", "keyboard")) return "keyboard";
        if (containsAny(text, "chuot", "mouse", "mx master")) return "mouse";
        if (containsAny(text, "usb 3", "usb-a", "usb flash", "usb 64", "usb 128", "thumb drive", "flash drive")) return "usb";
        if (containsAny(text, "tai nghe", "airpods", "buds", "headphone", "earbud", "headset", "wh-1000")) return "earphone";
        return "";
    }

    private static String specsText(List<ProductSpec> specs) {
        if (specs == null || specs.isEmpty()) {
            return "";
        }
        StringBuilder out = new StringBuilder();
        for (ProductSpec spec : specs) {
            if (spec == null) {
                continue;
            }
            out.append(' ').append(spec.label() == null ? "" : spec.label());
            out.append(' ').append(spec.value() == null ? "" : spec.value());
        }
        return out.toString();
    }

    private static double screenInches(Product product) {
        double fromSpec = maxInch(specValue(product.specs(), "Màn hình"));
        if (fromSpec > 0) {
            return fromSpec;
        }
        return maxInch(product.shortDescription());
    }

    private static double maxInch(String text) {
        if (text == null || text.isBlank()) {
            return 0;
        }
        double max = 0;
        java.util.regex.Matcher matcher = java.util.regex.Pattern
                .compile("(\\d+(?:[.,]\\d+)?)\\s*inch", java.util.regex.Pattern.CASE_INSENSITIVE)
                .matcher(text);
        while (matcher.find()) {
            double size = Double.parseDouble(matcher.group(1).replace(',', '.'));
            if (size >= 1.5 && size <= 10 && size > max) {
                max = size;
            }
        }
        return max;
    }

    private static String safe(String value) {
        return value == null ? "" : value;
    }

    private static boolean isApple(String brand) {
        return "apple".equals(brand) || "iphone".equals(brand) || "ipad".equals(brand) || "macbook".equals(brand);
    }

    private static boolean containsAny(String hay, String... needles) {
        for (String needle : needles) {
            if (hay.contains(needle)) {
                return true;
            }
        }
        return false;
    }
}
