package backend.inventory.adapter.out.persistence;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.catalog.adapter.out.persistence.repository.ProductJpaRepository;
import backend.inventory.adapter.out.persistence.entity.ProductVariantEntity;
import backend.inventory.adapter.out.persistence.repository.ProductVariantJpaRepository;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Component
@Transactional(readOnly = true)
public class InventoryPersistenceAdapter implements InventoryPort {

    private final ProductVariantJpaRepository variantJpaRepository;
    private final ProductJpaRepository productJpaRepository;

    public InventoryPersistenceAdapter(
            ProductVariantJpaRepository variantJpaRepository,
            ProductJpaRepository productJpaRepository
    ) {
        this.variantJpaRepository = variantJpaRepository;
        this.productJpaRepository = productJpaRepository;
    }

    @Override
    public List<ProductVariant> searchSellerVariants(Long sellerId, String query, boolean lowStockOnly) {
        return variantJpaRepository.searchForSeller(sellerId, blankToEmpty(query), lowStockOnly).stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    public Optional<ProductVariant> findSellerVariant(Long sellerId, Long variantId) {
        return variantJpaRepository.findByIdAndSeller(variantId, sellerId).map(this::toDomain);
    }

    @Override
    @Transactional
    public ProductVariant updateStock(Long variantId, int stock) {
        ProductVariantEntity entity = variantJpaRepository.findById(variantId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay bien the"));
        entity.setStock(stock);
        return toDomain(variantJpaRepository.save(entity));
    }

    @Override
    @Transactional
    public boolean decrementStock(Long variantId, int quantity) {
        if (quantity < 1) {
            return false;
        }
        return variantJpaRepository.decrementStock(variantId, quantity) == 1;
    }

    @Override
    public Optional<ProductVariant> findByProductVariant(Long productId, String storage, String color) {
        return variantJpaRepository.findByProductAndVariant(
                        productId,
                        storage == null ? "" : storage,
                        color == null ? "" : color
                )
                .map(this::toDomain);
    }

    @Override
    @Transactional
    public ProductVariant findOrCreateVariant(
            Long productId,
            String storage,
            String color,
            String colorName,
            long unitPrice,
            int initialStock
    ) {
        String normalizedStorage = storage == null ? "" : storage.trim();
        String normalizedColor = color == null ? "" : color.trim();
        return findByProductVariant(productId, normalizedStorage, normalizedColor)
                .orElseGet(() -> {
                    saveVariant(
                            productId,
                            normalizedStorage,
                            normalizedColor,
                            colorName,
                            Math.max(initialStock, 0),
                            unitPrice
                    );
                    return findByProductVariant(productId, normalizedStorage, normalizedColor)
                            .orElseThrow(() -> new CatalogException(
                                    HttpStatus.INTERNAL_SERVER_ERROR,
                                    "Khong the tao bien the san pham"
                            ));
                });
    }

    @Override
    @Transactional
    public void saveVariant(Long productId, String storage, String color, String colorName, int stock, long unitPrice) {
        ProductEntity product = productJpaRepository.findById(productId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        ProductVariantEntity entity = new ProductVariantEntity();
        entity.setProduct(product);
        entity.setStorage(storage == null ? "" : storage);
        entity.setColor(color == null ? "" : color);
        entity.setColorName(colorName == null || colorName.isBlank() ? (color == null ? "" : color) : colorName);
        entity.setStock(Math.max(0, stock));
        entity.setUnitPrice(unitPrice);
        variantJpaRepository.save(entity);
    }

    @Override
    public boolean hasVariants(Long productId) {
        return variantJpaRepository.existsByProduct_Id(productId);
    }

    @Override
    public long countLowStock(Long sellerId) {
        return variantJpaRepository.countByProduct_Seller_IdAndStockLessThan(sellerId, 5);
    }

    @Override
    public List<Long> listProductIdsWithoutVariants() {
        return productJpaRepository.findAll().stream()
                .map(ProductEntity::getId)
                .filter(id -> !variantJpaRepository.existsByProduct_Id(id))
                .toList();
    }

    private ProductVariant toDomain(ProductVariantEntity entity) {
        ProductEntity product = entity.getProduct();
        return new ProductVariant(
                entity.getId(),
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getCategory().getSlug(),
                entity.getStorage(),
                entity.getColor(),
                entity.getColorName(),
                entity.getStock(),
                entity.getUnitPrice()
        );
    }

    private static String blankToEmpty(String value) {
        if (value == null || value.isBlank()) {
            return "";
        }
        return value.trim();
    }
}
