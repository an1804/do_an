package backend.inventory.adapter.out.persistence;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.catalog.adapter.out.persistence.repository.ProductJpaRepository;
import backend.inventory.adapter.out.persistence.entity.InventoryStockLogEntity;
import backend.inventory.adapter.out.persistence.entity.ProductVariantEntity;
import backend.inventory.adapter.out.persistence.repository.InventoryStockLogJpaRepository;
import backend.inventory.adapter.out.persistence.repository.ProductVariantJpaRepository;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockMovement;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Component
@Transactional(readOnly = true)
public class InventoryPersistenceAdapter implements InventoryPort {

    private final ProductVariantJpaRepository variantJpaRepository;
    private final ProductJpaRepository productJpaRepository;
    private final InventoryStockLogJpaRepository stockLogJpaRepository;

    public InventoryPersistenceAdapter(
            ProductVariantJpaRepository variantJpaRepository,
            ProductJpaRepository productJpaRepository,
            InventoryStockLogJpaRepository stockLogJpaRepository
    ) {
        this.variantJpaRepository = variantJpaRepository;
        this.productJpaRepository = productJpaRepository;
        this.stockLogJpaRepository = stockLogJpaRepository;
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
    public ProductVariant updateStock(Long variantId, int stock, String actorEmail, String note) {
        ProductVariantEntity entity = variantJpaRepository.findById(variantId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay bien the"));
        int before = entity.getStock();
        entity.setStock(stock);
        ProductVariantEntity saved = variantJpaRepository.save(entity);
        writeLog(
                saved.getId(),
                saved.getProduct().getSeller().getId(),
                actorEmail,
                "ADJUST",
                stock - before,
                before,
                stock,
                null,
                note
        );
        return toDomain(saved);
    }

    @Override
    @Transactional
    public boolean decrementStock(
            Long variantId,
            int quantity,
            String actorEmail,
            String changeType,
            String referenceCode
    ) {
        if (quantity < 1) {
            return false;
        }
        ProductVariantEntity entity = variantJpaRepository.findById(variantId).orElse(null);
        if (entity == null) {
            return false;
        }
        Long sellerId = entity.getProduct().getSeller().getId();
        int before = entity.getStock();
        if (variantJpaRepository.decrementStock(variantId, quantity) != 1) {
            return false;
        }
        writeLog(
                variantId,
                sellerId,
                actorEmail == null || actorEmail.isBlank() ? "system" : actorEmail,
                changeType == null || changeType.isBlank() ? "SALE" : changeType,
                -quantity,
                before,
                before - quantity,
                referenceCode,
                null
        );
        return true;
    }

    @Override
    @Transactional
    public boolean incrementStock(
            Long variantId,
            int quantity,
            String actorEmail,
            String changeType,
            String referenceCode
    ) {
        if (quantity < 1) {
            return false;
        }
        ProductVariantEntity entity = variantJpaRepository.findById(variantId).orElse(null);
        if (entity == null) {
            return false;
        }
        Long sellerId = entity.getProduct().getSeller().getId();
        int before = entity.getStock();
        if (variantJpaRepository.incrementStock(variantId, quantity) != 1) {
            return false;
        }
        writeLog(
                variantId,
                sellerId,
                actorEmail == null || actorEmail.isBlank() ? "system" : actorEmail,
                changeType == null || changeType.isBlank() ? "PAYMENT_TIMEOUT" : changeType,
                quantity,
                before,
                before + quantity,
                referenceCode,
                null
        );
        return true;
    }

    @Override
    public List<StockMovement> listStockMovements(Long sellerId, Long variantId, int limit) {
        int safeLimit = Math.max(1, Math.min(limit, 100));
        return stockLogJpaRepository.findRecentForVariant(sellerId, variantId).stream()
                .limit(safeLimit)
                .map(this::toMovement)
                .toList();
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
    public List<ProductVariant> findByProductId(Long productId) {
        if (productId == null) {
            return List.of();
        }
        return variantJpaRepository.findAllByProductId(productId).stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    public List<ProductVariant> findAllByProductId(Long productId) {
        if (productId == null) {
            return List.of();
        }
        return variantJpaRepository.findAllByProductIdIncludingInactive(productId).stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    public List<ProductVariant> findByProductIds(List<Long> productIds) {
        if (productIds == null || productIds.isEmpty()) {
            return List.of();
        }
        return variantJpaRepository.findAllByProductIds(productIds).stream()
                .map(this::toDomain)
                .toList();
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
        entity.setOriginalPrice(normalizeOriginalPrice(product.getOriginalPrice(), unitPrice));
        entity.setActive(true);
        variantJpaRepository.save(entity);
    }

    @Override
    @Transactional
    public void syncVariants(Long productId, List<VariantDraft> drafts) {
        if (productId == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "San pham khong hop le");
        }
        ProductEntity product = productJpaRepository.findById(productId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        List<ProductVariantEntity> existing = variantJpaRepository.findAllByProductIdIncludingInactive(productId);
        java.util.LinkedHashMap<String, ProductVariantEntity> byKey = new java.util.LinkedHashMap<>();
        for (ProductVariantEntity entity : existing) {
            byKey.putIfAbsent(variantKey(entity.getStorage(), entity.getColor()), entity);
        }
        java.util.LinkedHashSet<String> keep = new java.util.LinkedHashSet<>();
        if (drafts != null) {
            for (VariantDraft draft : drafts) {
                if (draft == null) {
                    continue;
                }
                String storage = draft.storage() == null ? "" : draft.storage().trim();
                String color = draft.color() == null ? "" : draft.color().trim();
                if (storage.isBlank() || color.isBlank() || draft.unitPrice() < 1) {
                    throw new CatalogException(HttpStatus.BAD_REQUEST, "Bien the san pham khong hop le");
                }
                String key = variantKey(storage, color);
                if (!keep.add(key)) {
                    continue;
                }
                ProductVariantEntity entity = byKey.get(key);
                if (entity == null) {
                    entity = new ProductVariantEntity();
                    entity.setProduct(product);
                    entity.setStorage(storage);
                    entity.setColor(color);
                    entity.setStock(draft.stock() == null ? 10 : Math.max(0, draft.stock()));
                } else if (draft.stock() != null) {
                    entity.setStock(Math.max(0, draft.stock()));
                }
                entity.setColorName(draft.colorName() == null || draft.colorName().isBlank() ? color : draft.colorName().trim());
                entity.setUnitPrice(draft.unitPrice());
                entity.setOriginalPrice(normalizeOriginalPrice(draft.originalPrice(), draft.unitPrice()));
                entity.setImage(normalizeImage(draft.image()));
                entity.setActive(true);
                variantJpaRepository.save(entity);
            }
        }
        for (ProductVariantEntity entity : existing) {
            if (!keep.contains(variantKey(entity.getStorage(), entity.getColor())) && entity.isActive()) {
                entity.setActive(false);
                variantJpaRepository.save(entity);
            }
        }
    }

    private static String normalizeImage(String image) {
        if (image == null) {
            return null;
        }
        String next = image.trim();
        return next.isEmpty() ? null : next;
    }

    private static Long normalizeOriginalPrice(Long originalPrice, long unitPrice) {
        if (originalPrice == null || originalPrice <= unitPrice) {
            return null;
        }
        return originalPrice;
    }

    private static String variantKey(String storage, String color) {
        String left = storage == null ? "" : storage.trim().toLowerCase(java.util.Locale.ROOT);
        String right = color == null ? "" : color.trim().toLowerCase(java.util.Locale.ROOT);
        return left + "|" + right;
    }

    @Override
    public boolean hasVariants(Long productId) {
        return variantJpaRepository.existsByProduct_Id(productId);
    }

    @Override
    public long countLowStock(Long sellerId) {
        return variantJpaRepository.countByProduct_Seller_IdAndStockLessThanEqualAndStockGreaterThan(sellerId, 5, 0);
    }

    @Override
    public List<Long> listProductIdsWithoutVariants() {
        return productJpaRepository.findAll().stream()
                .map(ProductEntity::getId)
                .filter(id -> !variantJpaRepository.existsByProduct_Id(id))
                .toList();
    }

    @Override
    @Transactional
    public boolean updateStorage(Long variantId, String storage) {
        if (variantId == null) {
            return false;
        }
        ProductVariantEntity entity = variantJpaRepository.findById(variantId).orElse(null);
        if (entity == null) {
            return false;
        }
        String next = storage == null ? "" : storage.trim();
        if (next.equals(entity.getStorage())) {
            return true;
        }
        Long productId = entity.getProduct().getId();
        if (variantJpaRepository.findByProductAndVariant(productId, next, entity.getColor()).isPresent()) {
            return false;
        }
        entity.setStorage(next);
        variantJpaRepository.save(entity);
        return true;
    }

    private void writeLog(
            Long variantId,
            Long sellerId,
            String actorEmail,
            String changeType,
            int delta,
            int before,
            int after,
            String referenceCode,
            String note
    ) {
        InventoryStockLogEntity log = new InventoryStockLogEntity();
        log.setVariantId(variantId);
        log.setSellerId(sellerId);
        log.setActorEmail(actorEmail == null || actorEmail.isBlank() ? "system" : actorEmail.trim().toLowerCase());
        log.setChangeType(changeType);
        log.setQuantityDelta(delta);
        log.setStockBefore(before);
        log.setStockAfter(after);
        log.setReferenceCode(referenceCode);
        log.setNote(note);
        log.setCreatedAt(Instant.now());
        stockLogJpaRepository.save(log);
    }

    private ProductVariant toDomain(ProductVariantEntity entity) {
        ProductEntity product = entity.getProduct();
        return new ProductVariant(
                entity.getId(),
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getImage(),
                product.getCategory().getSlug(),
                entity.getStorage(),
                entity.getColor(),
                entity.getColorName(),
                entity.getStock(),
                entity.getUnitPrice(),
                entity.getOriginalPrice(),
                entity.getImage()
        );
    }

    private StockMovement toMovement(InventoryStockLogEntity entity) {
        return new StockMovement(
                entity.getId(),
                entity.getVariantId(),
                entity.getActorEmail(),
                entity.getChangeType(),
                entity.getQuantityDelta(),
                entity.getStockBefore(),
                entity.getStockAfter(),
                entity.getReferenceCode(),
                entity.getNote(),
                entity.getCreatedAt()
        );
    }

    private static String blankToEmpty(String value) {
        if (value == null || value.isBlank()) {
            return "";
        }
        return value.trim();
    }
}
