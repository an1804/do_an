package backend.inventory.domain.model;

public record ProductVariant(
        Long id,
        Long productId,
        String productName,
        String productSlug,
        String productImage,
        String category,
        String storage,
        String color,
        String colorName,
        int stock,
        long unitPrice,
        Long originalPrice,
        String image
) {
}
