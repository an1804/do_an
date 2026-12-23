package backend.loyalty.adapter.in.web.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateLoyaltySettingsRequest {

    @NotNull
    @Min(1000)
    private Long earnSpendVnd;

    @NotNull
    @Min(1)
    private Integer earnPoints;

    @NotNull
    @Min(1)
    private Long redeemVndPerPoint;
}
