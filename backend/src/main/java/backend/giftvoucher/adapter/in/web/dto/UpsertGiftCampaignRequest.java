package backend.giftvoucher.adapter.in.web.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
public class UpsertGiftCampaignRequest {

    @NotBlank
    private String name;

    private String description;

    @NotBlank
    private String triggerCategorySlug;

    @NotBlank
    private String redeemCategorySlug;

    /** Empty = all brands in the trigger category. */
    private List<String> triggerBrandSlugs = new ArrayList<>();

    @NotNull
    @Min(1000)
    private Long rewardAmountVnd;

    @NotNull
    @Min(1)
    private Integer validDays;

    @NotNull
    private Boolean active;
}
