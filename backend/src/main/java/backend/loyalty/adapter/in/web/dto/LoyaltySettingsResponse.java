package backend.loyalty.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class LoyaltySettingsResponse {
    private long earnSpendVnd;
    private int earnPoints;
    private long redeemVndPerPoint;
    private String updatedAt;
    private String formulaLabel;
}
