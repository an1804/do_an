package backend.inventory.adapter.out.persistence;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.inventory.adapter.out.persistence.entity.InventoryStockRequestEntity;
import backend.inventory.adapter.out.persistence.entity.ProductVariantEntity;
import backend.inventory.adapter.out.persistence.repository.InventoryStockRequestJpaRepository;
import backend.inventory.adapter.out.persistence.repository.ProductVariantJpaRepository;
import backend.inventory.application.port.out.StockChangeRequestPort;
import backend.inventory.domain.model.StockChangeRequest;
import backend.inventory.domain.model.StockChangeRequestStatus;
import backend.shared.exception.CatalogException;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.Optional;

@Component
@Transactional(readOnly = true)
public class StockChangeRequestPersistenceAdapter implements StockChangeRequestPort {

    private final InventoryStockRequestJpaRepository requestJpaRepository;
    private final ProductVariantJpaRepository variantJpaRepository;

    public StockChangeRequestPersistenceAdapter(
            InventoryStockRequestJpaRepository requestJpaRepository,
            ProductVariantJpaRepository variantJpaRepository
    ) {
        this.requestJpaRepository = requestJpaRepository;
        this.variantJpaRepository = variantJpaRepository;
    }

    @Override
    @Transactional
    public StockChangeRequest createPending(
            Long sellerId,
            Long variantId,
            String requestedByEmail,
            int stockBefore,
            int requestedStock,
            int quantityDelta
    ) {
        InventoryStockRequestEntity entity = new InventoryStockRequestEntity();
        entity.setSellerId(sellerId);
        entity.setVariantId(variantId);
        entity.setRequestedByEmail(normalizeEmail(requestedByEmail));
        entity.setStockBefore(stockBefore);
        entity.setRequestedStock(requestedStock);
        entity.setQuantityDelta(quantityDelta);
        entity.setStatus(StockChangeRequestStatus.PENDING.name());
        entity.setCreatedAt(Instant.now());
        return toDomain(requestJpaRepository.save(entity));
    }

    @Override
    public Optional<StockChangeRequest> findById(Long sellerId, Long requestId) {
        return requestJpaRepository.findByIdAndSellerId(requestId, sellerId).map(this::toDomain);
    }

    @Override
    public Optional<StockChangeRequest> findPendingByVariant(Long sellerId, Long variantId) {
        return requestJpaRepository
                .findFirstBySellerIdAndVariantIdAndStatus(sellerId, variantId, StockChangeRequestStatus.PENDING.name())
                .map(this::toDomain);
    }

    @Override
    public List<StockChangeRequest> listBySeller(Long sellerId, StockChangeRequestStatus status, int limit) {
        int size = Math.max(1, Math.min(limit, 200));
        String statusName = status == null ? null : status.name();
        return requestJpaRepository.findForSeller(sellerId, statusName, PageRequest.of(0, size)).stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    @Transactional
    public StockChangeRequest markReviewed(
            Long requestId,
            StockChangeRequestStatus status,
            String reviewedByEmail,
            String reviewNote
    ) {
        InventoryStockRequestEntity entity = requestJpaRepository.findById(requestId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay yeu cau ton kho"));
        entity.setStatus(status.name());
        entity.setReviewedByEmail(normalizeEmail(reviewedByEmail));
        entity.setReviewedAt(Instant.now());
        entity.setReviewNote(blankToNull(reviewNote));
        return toDomain(requestJpaRepository.save(entity));
    }

    @Override
    @Transactional
    public int cancelPendingForVariant(Long sellerId, Long variantId, String reviewedByEmail, String reviewNote) {
        List<InventoryStockRequestEntity> pending = requestJpaRepository.findBySellerIdAndVariantIdAndStatus(
                sellerId,
                variantId,
                StockChangeRequestStatus.PENDING.name()
        );
        Instant now = Instant.now();
        String actor = normalizeEmail(reviewedByEmail);
        String note = blankToNull(reviewNote);
        for (InventoryStockRequestEntity entity : pending) {
            entity.setStatus(StockChangeRequestStatus.CANCELLED.name());
            entity.setReviewedByEmail(actor);
            entity.setReviewedAt(now);
            entity.setReviewNote(note);
        }
        if (!pending.isEmpty()) {
            requestJpaRepository.saveAll(pending);
        }
        return pending.size();
    }

    private StockChangeRequest toDomain(InventoryStockRequestEntity entity) {
        ProductVariantEntity variant = variantJpaRepository.findById(entity.getVariantId()).orElse(null);
        ProductEntity product = variant == null ? null : variant.getProduct();
        return new StockChangeRequest(
                entity.getId(),
                entity.getVariantId(),
                entity.getSellerId(),
                product == null ? null : product.getId(),
                product == null ? "" : product.getName(),
                product == null ? "" : product.getSlug(),
                product == null || product.getCategory() == null ? "" : product.getCategory().getSlug(),
                variant == null ? "" : variant.getStorage(),
                variant == null ? "" : variant.getColor(),
                variant == null ? "" : variant.getColorName(),
                entity.getRequestedByEmail(),
                entity.getStockBefore(),
                entity.getRequestedStock(),
                entity.getQuantityDelta(),
                variant == null ? 0 : variant.getStock(),
                StockChangeRequestStatus.valueOf(entity.getStatus()),
                entity.getReviewedByEmail(),
                entity.getReviewedAt(),
                entity.getReviewNote(),
                entity.getCreatedAt()
        );
    }

    private static String normalizeEmail(String email) {
        if (email == null || email.isBlank()) {
            return "system";
        }
        return email.trim().toLowerCase(Locale.ROOT);
    }

    private static String blankToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.length() > 255 ? trimmed.substring(0, 255) : trimmed;
    }
}
