package backend.recommend.domain.service;

import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Pattern;

/**
 * Resolves canonical model keys used to match devices with compatible accessories.
 * Prefers spec {@code Mã model}; otherwise derives from slug / name (storage suffix stripped).
 */
public final class ProductModelKeys {

    public static final String MODEL_SPEC_LABEL = "Mã model";
    public static final String COMPAT_SPEC_LABEL = "Tương thích";

    private static final Pattern STORAGE_SUFFIX = Pattern.compile(
            "(?:[-_\\s])?(?:\\d+)?(?:gb|tb)$",
            Pattern.CASE_INSENSITIVE
    );
    private static final Pattern NON_ALNUM = Pattern.compile("[^a-z0-9]+");
    private static final Set<String> DEVICE_CATEGORIES = Set.of(
            "phone", "tablet", "laptop", "smartwatch"
    );

    private ProductModelKeys() {
    }

    public static boolean isDeviceCategory(String category) {
        if (category == null) {
            return false;
        }
        return DEVICE_CATEGORIES.contains(category.trim().toLowerCase(Locale.ROOT));
    }

    /** Ordered unique keys for a catalog product (seed device or accessory name hints). */
    public static List<String> keysFor(Product product) {
        if (product == null) {
            return List.of();
        }
        LinkedHashSet<String> keys = new LinkedHashSet<>();
        addNormalized(keys, specValue(product.specs(), MODEL_SPEC_LABEL));
        addNormalized(keys, stripStorage(product.slug()));
        addNormalized(keys, product.slug());
        addNormalized(keys, stripStorage(product.name()));
        addNormalized(keys, product.name());
        return List.copyOf(keys);
    }

    /** Keys declared on an accessory via {@code Tương thích} (comma / semicolon / slash separated). */
    public static List<String> compatibilityKeys(Product accessory) {
        if (accessory == null) {
            return List.of();
        }
        String raw = specValue(accessory.specs(), COMPAT_SPEC_LABEL);
        if (raw.isBlank()) {
            return List.of();
        }
        LinkedHashSet<String> keys = new LinkedHashSet<>();
        for (String part : raw.split("[,;/|]")) {
            addNormalized(keys, part);
            addNormalized(keys, stripStorage(part));
        }
        return List.copyOf(keys);
    }

    public static String normalize(String raw) {
        if (raw == null || raw.isBlank()) {
            return "";
        }
        String folded = Normalizer.normalize(raw.trim(), Normalizer.Form.NFD)
                .replaceAll("\\p{M}+", "");
        folded = folded.toLowerCase(Locale.ROOT);
        folded = NON_ALNUM.matcher(folded).replaceAll("-");
        folded = folded.replaceAll("^-+|-+$", "");
        folded = folded.replaceAll("-{2,}", "-");
        return folded;
    }

    public static String stripStorage(String raw) {
        String normalized = normalize(raw);
        if (normalized.isBlank()) {
            return "";
        }
        String current = normalized;
        for (int i = 0; i < 3; i++) {
            String next = STORAGE_SUFFIX.matcher(current).replaceFirst("");
            next = next.replaceAll("-+$", "");
            if (next.equals(current)) {
                break;
            }
            current = next;
        }
        // Common retail slug tails: iphone-16-pro-256gb → already stripped; also drop lone capacity tokens mid-slug end.
        current = current.replaceAll("-(?:128|256|512|1024|1)-?(?:gb|tb)?$", "");
        current = current.replaceAll("-+$", "");
        return current;
    }

    private static void addNormalized(Set<String> keys, String raw) {
        String key = normalize(raw);
        if (!key.isBlank() && key.length() >= 3) {
            keys.add(key);
        }
        String stripped = stripStorage(raw);
        if (!stripped.isBlank() && stripped.length() >= 3) {
            keys.add(stripped);
        }
    }

    private static String specValue(List<ProductSpec> specs, String label) {
        if (specs == null || label == null) {
            return "";
        }
        String want = label.trim().toLowerCase(Locale.ROOT);
        for (ProductSpec spec : specs) {
            if (spec == null || spec.label() == null) {
                continue;
            }
            if (spec.label().trim().toLowerCase(Locale.ROOT).equals(want)) {
                return spec.value() == null ? "" : spec.value().trim();
            }
        }
        return "";
    }

    /** Expose for tests / debugging. */
    public static List<String> debugKeys(String... raw) {
        List<String> out = new ArrayList<>();
        for (String value : raw) {
            out.add(normalize(value));
        }
        return out;
    }
}
