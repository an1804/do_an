package backend.review.adapter.out.persistence;

import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.review.adapter.out.persistence.entity.ProductReviewEntity;
import backend.review.adapter.out.persistence.repository.ProductReviewJpaRepository;
import backend.review.application.port.out.ProductRatingPort;
import backend.review.application.port.out.ReviewPort;
import backend.review.domain.model.ManagedProductReview;
import backend.review.domain.model.ProductRatingSummary;
import backend.review.domain.model.ProductReview;
import backend.shared.exception.CatalogException;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Component
public class ReviewPersistenceAdapter implements ReviewPort, ProductRatingPort {

    private final ProductReviewJpaRepository productReviewJpaRepository;
    private final CatalogPort catalogPort;

    public ReviewPersistenceAdapter(
            ProductReviewJpaRepository productReviewJpaRepository,
            CatalogPort catalogPort
    ) {
        this.productReviewJpaRepository = productReviewJpaRepository;
        this.catalogPort = catalogPort;
    }

    @Override
    public ProductRatingSummary summaryForProduct(Long productId) {
        if (productId == null) {
            return ProductRatingSummary.empty();
        }
        long count = productReviewJpaRepository.countVisibleByProductId(productId);
        if (count < 1) {
            return ProductRatingSummary.empty();
        }
        Double avg = productReviewJpaRepository.averageVisibleRating(productId);
        double average = avg == null ? 0d : avg;

        long[] stars = new long[6];
        for (Object[] row : productReviewJpaRepository.countVisibleGroupedByRating(productId)) {
            if (row == null || row.length < 2 || row[0] == null) {
                continue;
            }
            int star = ((Number) row[0]).intValue();
            if (star >= 1 && star <= 5) {
                stars[star] = ((Number) row[1]).longValue();
            }
        }
        double rounded = Math.round(average * 10d) / 10d;
        return new ProductRatingSummary(rounded, count, stars[5], stars[4], stars[3], stars[2], stars[1]);
    }

    @Override
    public List<ProductReview> listVisibleByProductId(Long productId, int limit) {
        if (productId == null) {
            return List.of();
        }
        return productReviewJpaRepository
                .findByProductIdAndHiddenFalseOrderByCreatedAtDesc(productId, PageRequest.of(0, Math.max(limit, 1)))
                .stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    public List<ManagedProductReview> listManagedAll(String query, Boolean hidden) {
        String normalized = normalizeSearch(query);
        boolean searching = !normalized.isEmpty();
        return productReviewJpaRepository.findManagedAll(searching, normalized, hidden).stream()
                .map(this::toManaged)
                .toList();
    }

    @Override
    public List<ManagedProductReview> listManagedBySeller(Long sellerId, String query) {
        if (sellerId == null) {
            return List.of();
        }
        String normalized = normalizeSearch(query);
        boolean searching = !normalized.isEmpty();
        return productReviewJpaRepository.findManagedBySeller(sellerId, searching, normalized).stream()
                .map(this::toManaged)
                .toList();
    }

    @Override
    public Optional<ProductReview> findById(Long reviewId) {
        if (reviewId == null) {
            return Optional.empty();
        }
        return productReviewJpaRepository.findById(reviewId).map(this::toDomain);
    }

    @Override
    public List<ProductReview> listByAccountId(Long accountId) {
        if (accountId == null) {
            return List.of();
        }
        return productReviewJpaRepository.findByAccountIdOrderByCreatedAtDesc(accountId).stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    public boolean existsByProductAndAccount(Long productId, Long accountId) {
        if (productId == null || accountId == null) {
            return false;
        }
        return productReviewJpaRepository.existsByProductIdAndAccountId(productId, accountId);
    }

    @Override
    public ProductReview saveNew(ProductReview review) {
        ProductReviewEntity entity = new ProductReviewEntity();
        entity.setProductId(review.productId());
        entity.setAccountId(review.accountId());
        entity.setAuthorName(review.authorName());
        entity.setRating((short) review.rating());
        entity.setComment(review.comment());
        entity.setHidden(false);
        entity.setCreatedAt(review.createdAt() == null ? Instant.now() : review.createdAt());
        return toDomain(productReviewJpaRepository.save(entity));
    }

    @Override
    public ProductReview updateVisibility(Long reviewId, boolean hidden) {
        ProductReviewEntity entity = productReviewJpaRepository.findById(reviewId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay danh gia"));
        entity.setHidden(hidden);
        return toDomain(productReviewJpaRepository.save(entity));
    }

    @Override
    public ProductReview updateReply(Long reviewId, String reply, String replyAuthorName) {
        ProductReviewEntity entity = productReviewJpaRepository.findById(reviewId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay danh gia"));
        String trimmed = reply == null ? "" : reply.trim();
        if (trimmed.isBlank()) {
            entity.setReply(null);
            entity.setReplyAuthorName(null);
            entity.setRepliedAt(null);
        } else {
            entity.setReply(trimmed);
            entity.setReplyAuthorName(replyAuthorName);
            entity.setRepliedAt(Instant.now());
        }
        return toDomain(productReviewJpaRepository.save(entity));
    }

    private ManagedProductReview toManaged(ProductReviewEntity entity) {
        Product product = catalogPort.loadProductById(entity.getProductId()).orElse(null);
        return new ManagedProductReview(
                entity.getId(),
                entity.getProductId(),
                product == null ? ("#" + entity.getProductId()) : product.name(),
                product == null ? "" : product.slug(),
                entity.getAuthorName(),
                entity.getRating(),
                entity.getComment(),
                entity.isHidden(),
                entity.getReply(),
                entity.getReplyAuthorName(),
                entity.getRepliedAt(),
                entity.getCreatedAt()
        );
    }

    private ProductReview toDomain(ProductReviewEntity entity) {
        return new ProductReview(
                entity.getId(),
                entity.getProductId(),
                entity.getAccountId(),
                entity.getAuthorName(),
                entity.getRating(),
                entity.getComment(),
                entity.isHidden(),
                entity.getReply(),
                entity.getReplyAuthorName(),
                entity.getRepliedAt(),
                entity.getCreatedAt()
        );
    }

    private static String normalizeSearch(String value) {
        if (value == null || value.isBlank()) {
            return "";
        }
        return value.trim();
    }
}
