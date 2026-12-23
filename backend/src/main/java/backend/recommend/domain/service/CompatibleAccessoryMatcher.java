package backend.recommend.domain.service;

import backend.catalog.domain.model.Product;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Objects;

/**
 * Picks accessories whose {@code Tương thích} keys overlap the seed device model keys.
 */
public final class CompatibleAccessoryMatcher {

    private CompatibleAccessoryMatcher() {
    }

    public static List<Product> match(Product seed, List<Product> accessories, int limit) {
        if (seed == null || accessories == null || accessories.isEmpty() || limit < 1) {
            return List.of();
        }
        if (!ProductModelKeys.isDeviceCategory(seed.category())) {
            return List.of();
        }
        List<String> seedKeys = ProductModelKeys.keysFor(seed);
        if (seedKeys.isEmpty()) {
            return List.of();
        }

        List<Product> matched = new ArrayList<>();
        for (Product accessory : accessories) {
            if (accessory == null || accessory.id() == null) {
                continue;
            }
            if (Objects.equals(accessory.id(), seed.id())) {
                continue;
            }
            if (!"accessory".equalsIgnoreCase(safe(accessory.category()))) {
                continue;
            }
            List<String> compat = ProductModelKeys.compatibilityKeys(accessory);
            if (compat.isEmpty()) {
                continue;
            }
            if (overlaps(seedKeys, compat)) {
                matched.add(accessory);
            }
            if (matched.size() >= limit) {
                break;
            }
        }
        return List.copyOf(matched);
    }

    static boolean overlaps(List<String> seedKeys, List<String> compatKeys) {
        for (String seed : seedKeys) {
            for (String compat : compatKeys) {
                if (keysMatch(seed, compat)) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * Exact key match, or a hyphen-bounded prefix/suffix whose extra segment is
     * only a brand prefix or a storage suffix. {@code iphone-16} must not match
     * {@code iphone-16-pro}.
     */
    static boolean keysMatch(String a, String b) {
        if (a == null || b == null || a.isBlank() || b.isBlank()) {
            return false;
        }
        if (a.equals(b)) {
            return true;
        }
        String shorter = a.length() <= b.length() ? a : b;
        String longer = a.length() <= b.length() ? b : a;
        if (shorter.length() < 8) {
            return false;
        }
        if (longer.startsWith(shorter + "-")) {
            return isStorageSuffix(longer.substring(shorter.length() + 1));
        }
        if (longer.endsWith("-" + shorter)) {
            String prefix = longer.substring(0, longer.length() - shorter.length() - 1);
            return isBrandPrefix(prefix);
        }
        return false;
    }

    private static boolean isStorageSuffix(String remainder) {
        if (remainder == null || remainder.isBlank()) {
            return false;
        }
        for (String token : remainder.split("-")) {
            if (!token.matches("\\d+(gb|tb)?") && !token.matches("(gb|tb)")) {
                return false;
            }
        }
        return true;
    }

    private static boolean isBrandPrefix(String prefix) {
        if (prefix == null || prefix.isBlank()) {
            return false;
        }
        for (String token : prefix.split("-")) {
            if (token.isBlank() || token.chars().anyMatch(Character::isDigit)) {
                return false;
            }
        }
        return true;
    }

    private static String safe(String value) {
        return value == null ? "" : value.trim().toLowerCase(Locale.ROOT);
    }
}
