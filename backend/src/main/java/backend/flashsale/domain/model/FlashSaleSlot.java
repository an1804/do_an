package backend.flashsale.domain.model;

import java.time.Instant;
import java.util.List;

public record FlashSaleSlot(
        Long id,
        String title,
        Instant startsAt,
        Instant endsAt,
        boolean active,
        Instant createdAt,
        List<FlashSaleItem> items
) {
    public FlashSaleSlot {
        items = items == null ? List.of() : List.copyOf(items);
    }
}
