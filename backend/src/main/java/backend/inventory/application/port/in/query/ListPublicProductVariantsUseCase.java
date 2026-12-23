package backend.inventory.application.port.in.query;

import backend.inventory.domain.model.ProductVariant;

import java.util.List;

public interface ListPublicProductVariantsUseCase {
    List<PublicProductVariant> listBySlug(String slug);

    List<PublicProductVariant> listByProductId(Long productId);

    java.util.Map<Long, List<PublicProductVariant>> listByProductIds(List<Long> productIds);

    java.util.Map<Long, List<PublicProductVariant>> listForProducts(java.util.List<backend.catalog.domain.model.Product> products);

    record PublicProductVariant(
            Long id,
            String storage,
            String color,
            String colorName,
            int stock,
            long unitPrice,
            Long originalPrice,
            String image
    ) {
        public static PublicProductVariant from(ProductVariant variant, long unitPrice) {
            return new PublicProductVariant(
                    variant.id(),
                    variant.storage(),
                    variant.color(),
                    variant.colorName(),
                    variant.stock(),
                    unitPrice,
                    variant.originalPrice(),
                    variant.image()
            );
        }
    }
}
