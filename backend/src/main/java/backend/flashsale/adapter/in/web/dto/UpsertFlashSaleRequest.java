package backend.flashsale.adapter.in.web.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record UpsertFlashSaleRequest(
        @NotBlank String title,
        @NotNull String startsAt,
        @NotNull String endsAt,
        @NotNull Boolean active,
        List<Item> items
) {
    public record Item(
            @NotNull Long productId,
            @NotNull Long flashPrice,
            Integer sortOrder,
            Integer quantity
    ) {
    }
}
