package backend.loyalty.domain.model;

import java.time.Instant;

public record LoyaltySettings(
        long earnSpendVnd,
        int earnPoints,
        long redeemVndPerPoint,
        Instant updatedAt
) {
}
