package backend.flashsale.adapter.in.web.dto;

import java.util.List;

public record FlashSaleSlotResponse(
        Long id,
        String title,
        String startsAt,
        String endsAt,
        boolean active,
        String status,
        long remainingSeconds,
        String clockLabel,
        List<FlashSaleItemResponse> items
) {
}
