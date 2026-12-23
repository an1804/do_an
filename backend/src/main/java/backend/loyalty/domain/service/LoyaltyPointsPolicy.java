package backend.loyalty.domain.service;

import backend.loyalty.domain.model.LoyaltySettings;

public final class LoyaltyPointsPolicy {

    private LoyaltyPointsPolicy() {
    }

    public static long earnPoints(LoyaltySettings settings, long orderTotalVnd) {
        if (settings == null || orderTotalVnd < 1 || settings.earnSpendVnd() < 1 || settings.earnPoints() < 1) {
            return 0L;
        }
        return (orderTotalVnd / settings.earnSpendVnd()) * (long) settings.earnPoints();
    }

    public static long maxRedeemDiscountVnd(LoyaltySettings settings, long availablePoints, long payableAfterVoucher) {
        if (settings == null || availablePoints < 1 || payableAfterVoucher < 1 || settings.redeemVndPerPoint() < 1) {
            return 0L;
        }
        long byPoints = Math.multiplyExact(availablePoints, settings.redeemVndPerPoint());
        return Math.min(byPoints, payableAfterVoucher);
    }

    public static long pointsToDebit(LoyaltySettings settings, long discountVnd) {
        if (settings == null || discountVnd < 1 || settings.redeemVndPerPoint() < 1) {
            return 0L;
        }
        long points = discountVnd / settings.redeemVndPerPoint();
        if (discountVnd % settings.redeemVndPerPoint() != 0) {
            points += 1;
        }
        return points;
    }
}
