package backend.flashsale.domain.model;

public record FlashSaleItem(
        Long id,
        Long slotId,
        Long productId,
        long flashPrice,
        int sortOrder,
        int quantity,
        int soldQuantity
) {
    public int remaining() {
        return Math.max(0, quantity - soldQuantity);
    }

    public boolean available() {
        return remaining() > 0;
    }
}
