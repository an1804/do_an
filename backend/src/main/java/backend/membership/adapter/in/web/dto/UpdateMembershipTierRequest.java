package backend.membership.adapter.in.web.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record UpdateMembershipTierRequest(
        @NotBlank String label,
        @Min(0) long minLifetimeSpent,
        @NotNull @DecimalMin("0.01") BigDecimal earnMultiplier,
        int sortOrder,
        String badge,
        boolean active
) {
}
