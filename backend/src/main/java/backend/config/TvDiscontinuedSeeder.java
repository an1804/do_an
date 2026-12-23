package backend.config;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.catalog.adapter.out.persistence.repository.CategoryJpaRepository;
import backend.catalog.adapter.out.persistence.repository.ProductJpaRepository;
import backend.catalog.domain.model.ProductStatus;
import backend.inventory.adapter.out.persistence.repository.ProductVariantJpaRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * TV category is permanently discontinued: hide all products and zero variant stock.
 * Idempotent — safe on every boot.
 */
@Component
@Order(26)
public class TvDiscontinuedSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(TvDiscontinuedSeeder.class);
    private static final String TV_SLUG = "tv";
    private static final String TV_LABEL = "TV (ngừng kinh doanh)";

    private final CategoryJpaRepository categoryJpaRepository;
    private final ProductJpaRepository productJpaRepository;
    private final ProductVariantJpaRepository productVariantJpaRepository;

    public TvDiscontinuedSeeder(
            CategoryJpaRepository categoryJpaRepository,
            ProductJpaRepository productJpaRepository,
            ProductVariantJpaRepository productVariantJpaRepository
    ) {
        this.categoryJpaRepository = categoryJpaRepository;
        this.productJpaRepository = productJpaRepository;
        this.productVariantJpaRepository = productVariantJpaRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        categoryJpaRepository.findBySlug(TV_SLUG).ifPresent(category -> {
            if (!TV_LABEL.equals(category.getLabel())) {
                category.setLabel(TV_LABEL);
                categoryJpaRepository.save(category);
            }
        });

        List<ProductEntity> tvProducts = productJpaRepository.findByCategorySlug(TV_SLUG);
        if (tvProducts.isEmpty()) {
            return;
        }

        int hidden = 0;
        for (ProductEntity product : tvProducts) {
            if (product.getStatus() != ProductStatus.HIDDEN) {
                product.setStatus(ProductStatus.HIDDEN);
                productJpaRepository.save(product);
                hidden++;
            }
        }

        List<Long> productIds = tvProducts.stream().map(ProductEntity::getId).toList();
        int zeroed = productVariantJpaRepository.zeroStockForProductIds(productIds);

        if (hidden > 0 || zeroed > 0) {
            log.info("TV discontinued: hid {} product(s), zeroed stock on {} variant row(s)", hidden, zeroed);
        }
    }
}
