package backend.recommend.domain.service;

import java.util.Locale;

/**
 * Price bands aligned with storefront listing filters, per category.
 * A product belongs to the first band where {@code min <= price < max}.
 */
public final class SimilarProductBands {

    private static final long[][] PHONE = {
            {0, 2_000_000},
            {2_000_000, 4_000_000},
            {4_000_000, 7_000_000},
            {7_000_000, 13_000_000},
            {13_000_000, 20_000_000},
            {20_000_000, 30_000_000},
            {30_000_000, Long.MAX_VALUE}
    };
    private static final long[][] LAPTOP = {
            {0, 10_000_000},
            {10_000_000, 15_000_000},
            {15_000_000, 20_000_000},
            {20_000_000, 25_000_000},
            {25_000_000, 30_000_000},
            {30_000_000, Long.MAX_VALUE}
    };
    private static final long[][] TABLET = {
            {0, 5_000_000},
            {5_000_000, 8_000_000},
            {8_000_000, 12_000_000},
            {12_000_000, 18_000_000},
            {18_000_000, 25_000_000},
            {25_000_000, Long.MAX_VALUE}
    };
    private static final long[][] SMARTWATCH = {
            {0, 1_000_000},
            {1_000_000, 2_000_000},
            {2_000_000, 4_000_000},
            {4_000_000, 7_000_000},
            {7_000_000, 10_000_000},
            {10_000_000, 15_000_000},
            {15_000_000, Long.MAX_VALUE}
    };
    private static final long[][] MONITOR = {
            {0, 3_000_000},
            {3_000_000, 5_000_000},
            {5_000_000, 8_000_000},
            {8_000_000, 12_000_000},
            {12_000_000, Long.MAX_VALUE}
    };
    private static final long[][] ACCESSORY = {
            {0, 300_000},
            {300_000, 1_000_000},
            {1_000_000, 3_000_000},
            {3_000_000, 7_000_000},
            {7_000_000, Long.MAX_VALUE}
    };
    private static final long[][] TV = {
            {0, 8_000_000},
            {8_000_000, 15_000_000},
            {15_000_000, 25_000_000},
            {25_000_000, Long.MAX_VALUE}
    };
    private static final long[][] DEFAULT = {
            {0, 10_000_000},
            {10_000_000, 20_000_000},
            {20_000_000, Long.MAX_VALUE}
    };

    private SimilarProductBands() {
    }

    public static int bandIndex(String category, long price) {
        long[][] bands = bandsFor(category);
        long safePrice = Math.max(price, 0);
        for (int i = 0; i < bands.length; i++) {
            if (safePrice >= bands[i][0] && safePrice < bands[i][1]) {
                return i;
            }
        }
        return bands.length - 1;
    }

    public static int bandCount(String category) {
        return bandsFor(category).length;
    }

    private static long[][] bandsFor(String category) {
        String slug = category == null ? "" : category.trim().toLowerCase(Locale.ROOT);
        return switch (slug) {
            case "phone" -> PHONE;
            case "laptop" -> LAPTOP;
            case "tablet" -> TABLET;
            case "smartwatch" -> SMARTWATCH;
            case "monitor" -> MONITOR;
            case "accessory" -> ACCESSORY;
            case "tv" -> TV;
            default -> DEFAULT;
        };
    }
}
