package backend.order.domain.model;

public record OrderLine(
        Long id,
        Long productId,
        String productSlug,
        String productName,
        String productImage,
        String storage,
        String color,
        String colorName,
        int quantity,
        long unitPrice,
        long lineTotal,
        Long flashSaleItemId
) {
    public OrderLine(
            Long id,
            Long productId,
            String productSlug,
            String productName,
            String productImage,
            String storage,
            String color,
            String colorName,
            int quantity,
            long unitPrice,
            long lineTotal
    ) {
        this(
                id,
                productId,
                productSlug,
                productName,
                productImage,
                storage,
                color,
                colorName,
                quantity,
                unitPrice,
                lineTotal,
                null
        );
    }
}
