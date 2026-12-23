package backend.loyalty.domain.service;

import backend.loyalty.domain.model.LoyaltySettings;
import org.junit.jupiter.api.Test;

import java.time.Instant;

import static org.junit.jupiter.api.Assertions.assertEquals;

class LoyaltyPointsPolicyTest {

    private final LoyaltySettings settings = new LoyaltySettings(100_000L, 1, 1_000L, Instant.now());

    @Test
    void earnsBySpendThreshold() {
        assertEquals(0L, LoyaltyPointsPolicy.earnPoints(settings, 99_999L));
        assertEquals(1L, LoyaltyPointsPolicy.earnPoints(settings, 100_000L));
        assertEquals(2L, LoyaltyPointsPolicy.earnPoints(settings, 250_000L));
    }

    @Test
    void redeemsWholePoints() {
        assertEquals(50_000L, LoyaltyPointsPolicy.maxRedeemDiscountVnd(settings, 100, 50_000L));
        assertEquals(50L, LoyaltyPointsPolicy.pointsToDebit(settings, 50_000L));
    }
}
