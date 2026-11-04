package backend.inventory.application.port.out;

import backend.inventory.domain.model.ProductVariant;

import java.util.List;
import java.util.Optional;

public interface InventoryPort {
    List<ProductVariant> searchSellerVariants(Long sellerId, String query, boolean lowStockOnly);

    Optional<ProductVariant> findSellerVariant(Long sellerId, Long variantId);

    ProductVariant updateStock(Long variantId, int stock);

    boolean decrementStock(Long variantId, int quantity);

    Optional<ProductVariant> findByProductVariant(Long productId, String storage, String color);

    ProductVariant findOrCreateVariant(
            Long productId,
            String storage,
            String color,
            String colorName,
            long unitPrice,
            int initialStock
    );

    void saveVariant(Long productId, String storage, String color, String colorName, int stock, long unitPrice);

    boolean hasVariants(Long productId);

    long countLowStock(Long sellerId);

    List<Long> listProductIdsWithoutVariants();
}
