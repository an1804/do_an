package backend.recommend.domain.service;

import backend.recommend.domain.model.CoPurchaseScore;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/**
 * Pure ranking for "frequently bought together": exclude seed product, keep positive counts, sort desc, limit.
 */
public final class CoPurchaseRanking {

    private CoPurchaseRanking() {
    }

    public static List<CoPurchaseScore> rank(Long seedProductId, List<CoPurchaseScore> raw, int limit) {
        if (seedProductId == null || raw == null || raw.isEmpty() || limit < 1) {
            return List.of();
        }
        Map<Long, Long> best = new HashMap<>();
        for (CoPurchaseScore score : raw) {
            if (score == null || score.productId() == null) {
                continue;
            }
            if (Objects.equals(score.productId(), seedProductId)) {
                continue;
            }
            if (score.pairCount() < 1) {
                continue;
            }
            best.merge(score.productId(), score.pairCount(), Math::max);
        }
        List<CoPurchaseScore> filtered = new ArrayList<>();
        for (Map.Entry<Long, Long> entry : best.entrySet()) {
            filtered.add(new CoPurchaseScore(entry.getKey(), entry.getValue()));
        }
        filtered.sort(Comparator
                .comparingLong(CoPurchaseScore::pairCount).reversed()
                .thenComparing(CoPurchaseScore::productId));
        if (filtered.size() <= limit) {
            return List.copyOf(filtered);
        }
        return List.copyOf(filtered.subList(0, limit));
    }
}
