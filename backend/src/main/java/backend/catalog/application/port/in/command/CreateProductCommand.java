package backend.catalog.application.port.in.command;

import backend.catalog.domain.model.ProductSpec;

import java.util.List;

public record CreateProductCommand(
        String slug,
        String name,
        String category,
        Long price,
        Long originalPrice,
        String image,
        String shortDescription,
        List<ProductSpec> specs,
        List<ProductVariantDraft> variants
) {
    public CreateProductCommand(
            String slug,
            String name,
            String category,
            Long price,
            Long originalPrice,
            String image,
            String shortDescription,
            List<ProductSpec> specs
    ) {
        this(slug, name, category, price, originalPrice, image, shortDescription, specs, List.of());
    }
}
