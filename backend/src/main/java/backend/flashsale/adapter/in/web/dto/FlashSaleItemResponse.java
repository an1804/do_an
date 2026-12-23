package backend.flashsale.adapter.in.web.dto;

public record FlashSaleItemResponse(
        Long id,
        Long productId,
        long flashPrice,
        int sortOrder,
        int quantity,
        int soldQuantity,
        int remaining
) {
}
