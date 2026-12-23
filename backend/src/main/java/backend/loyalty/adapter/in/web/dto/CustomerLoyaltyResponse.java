package backend.loyalty.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class CustomerLoyaltyResponse {
    private long points;
    private long redeemableVnd;
    private long earnSpendVnd;
    private int earnPoints;
    private long redeemVndPerPoint;
    private String formulaLabel;
    private String membershipTierCode;
    private String membershipTierLabel;
    private String membershipBadge;
    private boolean vip;
    private BigDecimal earnMultiplier;
    private long lifetimeSpent;
}
