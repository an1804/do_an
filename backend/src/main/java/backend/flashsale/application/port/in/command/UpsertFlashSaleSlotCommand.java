package backend.flashsale.application.port.in.command;

import java.time.Instant;
import java.util.List;

public record UpsertFlashSaleSlotCommand(
        String title,
        Instant startsAt,
        Instant endsAt,
        boolean active,
        List<FlashSaleItemInput> items
) {
    public record FlashSaleItemInput(Long productId, long flashPrice, int sortOrder, int quantity) {
    }
}
