package backend.recommend.domain.service;

import backend.catalog.domain.model.Product;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.Set;

/**
 * Similar products: same category and same price band, one item per brand first.
 * Neighboring bands are used only when the same band has no candidates.
 * Accessories stay in the same subtype.
 */
public final class SimilarProductRanking {

    private SimilarProductRanking() {
    }

    public static List<Product> rank(Product seed, List<Product> candidates, int limit) {
        if (seed == null || seed.id() == null || candidates == null || candidates.isEmpty() || limit < 1) {
            return List.of();
        }
        String category = safe(seed.category());
        List<Product> pool = new ArrayList<>();
        for (Product candidate : candidates) {
            if (candidate == null || candidate.id() == null) {
                continue;
            }
            if (Objects.equals(candidate.id(), seed.id())) {
                continue;
            }
            if (!category.equals(safe(candidate.category()))) {
                continue;
            }
            pool.add(candidate);
        }
        if (pool.isEmpty()) {
            return List.of();
        }

        List<Product> preferred = pool;
        if ("accessory".equals(category)) {
            String seedSubtype = SimilarProductProfile.accessorySubtype(seed);
            if (!seedSubtype.isBlank()) {
                List<Product> sameType = new ArrayList<>();
                for (Product candidate : pool) {
                    if (seedSubtype.equals(SimilarProductProfile.accessorySubtype(candidate))) {
                        sameType.add(candidate);
                    }
                }
                preferred = sameType;
            }
        }
        if ("phone".equals(category)) {
            String seedForm = phoneForm(seed);
            List<Product> sameForm = new ArrayList<>();
            for (Product candidate : preferred) {
                if (seedForm.equals(phoneForm(candidate))) {
                    sameForm.add(candidate);
                }
            }
            preferred = sameForm;
        }
        if (preferred.isEmpty()) {
            return List.of();
        }

        int seedBand = SimilarProductBands.bandIndex(category, seed.price());
        int bandCount = SimilarProductBands.bandCount(category);
        String seedBrand = SimilarProductProfile.brandKey(seed);
        String seedLaptopType = "laptop".equals(category) ? SimilarProductProfile.laptopType(seed) : "";

        List<Product> selected = new ArrayList<>();
        Set<Long> selectedIds = new HashSet<>();
        pickFromBand(preferred, seed, seedBand, seedBrand, seedLaptopType, selected, selectedIds, limit);

        if (selected.isEmpty()) {
            for (int band = 0; band < bandCount && selected.size() < limit; band++) {
                if (Math.abs(band - seedBand) != 1) {
                    continue;
                }
                pickFromBand(preferred, seed, band, seedBrand, seedLaptopType, selected, selectedIds, limit);
            }
        }
        return List.copyOf(selected);
    }

    private static void pickFromBand(
            List<Product> pool,
            Product seed,
            int band,
            String seedBrand,
            String seedLaptopType,
            List<Product> selected,
            Set<Long> selectedIds,
            int limit
    ) {
        pickBand(pool, seed, band, seedBrand, seedLaptopType, true, true, selected, selectedIds, limit);
        pickBand(pool, seed, band, seedBrand, seedLaptopType, false, true, selected, selectedIds, limit);
        pickBand(pool, seed, band, seedBrand, seedLaptopType, false, false, selected, selectedIds, limit);
    }

    private static void pickBand(
            List<Product> pool,
            Product seed,
            int band,
            String seedBrand,
            String seedLaptopType,
            boolean otherBrandOnly,
            boolean uniqueBrand,
            List<Product> selected,
            Set<Long> selectedIds,
            int limit
    ) {
        if (selected.size() >= limit) {
            return;
        }
        List<Product> inBand = new ArrayList<>();
        for (Product candidate : pool) {
            if (selectedIds.contains(candidate.id())) {
                continue;
            }
            if (SimilarProductBands.bandIndex(candidate.category(), candidate.price()) != band) {
                continue;
            }
            inBand.add(candidate);
        }
        inBand.sort(candidateOrder(seed, seedLaptopType));

        Set<String> usedBrands = new HashSet<>();
        if (uniqueBrand) {
            for (Product already : selected) {
                usedBrands.add(brandSlot(already));
            }
        }
        for (Product candidate : inBand) {
            if (selected.size() >= limit) {
                return;
            }
            String brand = SimilarProductProfile.brandKey(candidate);
            if (otherBrandOnly && brand.equals(seedBrand) && !"other".equals(seedBrand)) {
                continue;
            }
            String slot = brandSlot(candidate);
            if (uniqueBrand && !usedBrands.add(slot)) {
                continue;
            }
            selected.add(candidate);
            selectedIds.add(candidate.id());
        }
    }

    private static Comparator<Product> candidateOrder(Product seed, String seedLaptopType) {
        return Comparator
                .comparingInt((Product product) -> laptopTypePenalty(product, seedLaptopType))
                .thenComparingLong(product -> Math.abs(product.price() - seed.price()))
                .thenComparing(Product::id);
    }

    private static int laptopTypePenalty(Product product, String seedLaptopType) {
        if (seedLaptopType == null || seedLaptopType.isBlank()) {
            return 0;
        }
        return seedLaptopType.equals(SimilarProductProfile.laptopType(product)) ? 0 : 1;
    }

    private static String brandSlot(Product product) {
        String brand = SimilarProductProfile.brandKey(product);
        if ("other".equals(brand) || brand.isBlank()) {
            return "other-" + product.id();
        }
        return brand;
    }

    private static String phoneForm(Product product) {
        if (SimilarProductProfile.featurePhone(product)) {
            return "feature";
        }
        if (SimilarProductProfile.foldablePhone(product)) {
            return "fold";
        }
        return "slab";
    }

    private static String safe(String value) {
        return value == null ? "" : value.trim().toLowerCase(Locale.ROOT);
    }
}
