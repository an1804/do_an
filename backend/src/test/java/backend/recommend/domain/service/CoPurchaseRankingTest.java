package backend.recommend.domain.service;

import backend.recommend.domain.model.CoPurchaseScore;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CoPurchaseRankingTest {

    @Test
    void excludesSeedAndNonPositiveCounts() {
        List<CoPurchaseScore> ranked = CoPurchaseRanking.rank(
                10L,
                List.of(
                        new CoPurchaseScore(10L, 99),
                        new CoPurchaseScore(20L, 5),
                        new CoPurchaseScore(30L, 0),
                        new CoPurchaseScore(null, 3),
                        new CoPurchaseScore(40L, 8)
                ),
                10
        );
        assertEquals(List.of(new CoPurchaseScore(40L, 8), new CoPurchaseScore(20L, 5)), ranked);
    }

    @Test
    void respectsLimitAndDedupes() {
        List<CoPurchaseScore> ranked = CoPurchaseRanking.rank(
                1L,
                List.of(
                        new CoPurchaseScore(2L, 3),
                        new CoPurchaseScore(2L, 9),
                        new CoPurchaseScore(3L, 7),
                        new CoPurchaseScore(4L, 7)
                ),
                2
        );
        assertEquals(2, ranked.size());
        assertEquals(2L, ranked.get(0).productId());
        assertEquals(3L, ranked.get(1).productId());
    }

    @Test
    void emptyWhenMissingSeedOrInput() {
        assertTrue(CoPurchaseRanking.rank(null, List.of(new CoPurchaseScore(1L, 1)), 5).isEmpty());
        assertTrue(CoPurchaseRanking.rank(1L, List.of(), 5).isEmpty());
        assertTrue(CoPurchaseRanking.rank(1L, null, 5).isEmpty());
        assertTrue(CoPurchaseRanking.rank(1L, List.of(new CoPurchaseScore(2L, 1)), 0).isEmpty());
    }
}
