package backend.inventory.application.port.out;

import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockMovement;

import java.util.List;
import java.util.Optional;

public interface InventoryPort {
    List<ProductVariant> searchSellerVariants(Long sellerId, String query, boolean lowStockOnly);

    Optional<ProductVariant> findSellerVariant(Long sellerId, Long variantId);

    ProductVariant updateStock(Long variantId, int stock, String actorEmail, String note);

    boolean decrementStock(
            Long variantId,
            int quantity,
            String actorEmail,
            String changeType,
            String referenceCode
    );

    /** Restores stock after unpaid QR timeout / cancel (inverse of decrement). */
    boolean incrementStock(
            Long variantId,
            int quantity,
            String actorEmail,
            String changeType,
            String referenceCode
    );

    List<StockMovement> listStockMovements(Long sellerId, Long variantId, int limit);

    Optional<ProductVariant> findByProductVariant(Long productId, String storage, String color);

    List<ProductVariant> findByProductId(Long productId);

    List<ProductVariant> findAllByProductId(Long productId);

    List<ProductVariant> findByProductIds(List<Long> productIds);

    ProductVariant findOrCreateVariant(
            Long productId,
            String storage,
            String color,
            String colorName,
            long unitPrice,
            int initialStock
    );

    void saveVariant(Long productId, String storage, String color, String colorName, int stock, long unitPrice);

    void syncVariants(Long productId, List<VariantDraft> drafts);

    record VariantDraft(
            String storage,
            String color,
            String colorName,
            Integer stock,
            long unitPrice,
            Long originalPrice,
            String image
    ) {
        public VariantDraft(
                String storage,
                String color,
                String colorName,
                Integer stock,
                long unitPrice
        ) {
            this(storage, color, colorName, stock, unitPrice, null, null);
        }

        public VariantDraft(
                String storage,
                String color,
                String colorName,
                Integer stock,
                long unitPrice,
                Long originalPrice
        ) {
            this(storage, color, colorName, stock, unitPrice, originalPrice, null);
        }
    }

    boolean hasVariants(Long productId);

    long countLowStock(Long sellerId);

    List<Long> listProductIdsWithoutVariants();

    boolean updateStorage(Long variantId, String storage);
}
