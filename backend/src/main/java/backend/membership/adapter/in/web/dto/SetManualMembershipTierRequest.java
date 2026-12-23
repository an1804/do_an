package backend.membership.adapter.in.web.dto;

import jakarta.validation.constraints.NotBlank;

public record SetManualMembershipTierRequest(
        @NotBlank String tierCode,
        boolean locked
) {
}
