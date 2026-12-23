package backend.catalog.adapter.in.web;

import backend.catalog.adapter.in.web.dto.CategoryResponse;
import backend.catalog.adapter.in.web.dto.ProductResponse;
import backend.catalog.adapter.in.web.dto.ProductSpecRequest;
import backend.catalog.adapter.in.web.dto.ProductSpecResponse;
import backend.catalog.adapter.in.web.dto.ProductVariantRequest;
import backend.catalog.adapter.in.web.dto.ProductVariantResponse;
import backend.catalog.adapter.in.web.dto.UpsertProductRequest;
import backend.catalog.application.port.in.command.CreateProductCommand;
import backend.catalog.application.port.in.command.ProductVariantDraft;
import backend.catalog.application.port.in.command.UpdateProductCommand;
import backend.catalog.domain.model.Category;
import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;
import backend.inventory.application.port.in.query.ListPublicProductVariantsUseCase;

import java.util.List;

public final class CatalogWebMapper {

    private CatalogWebMapper() {
    }

    public static ProductResponse toResponse(Product product) {
        return toResponse(product, 0L, 0d, 0L);
    }

    public static ProductResponse toResponse(Product product, long soldCount) {
        return toResponse(product, soldCount, 0d, 0L);
    }

    public static ProductResponse toResponse(Product product, long soldCount, double ratingAvg, long ratingCount) {
        return toResponse(product, soldCount, ratingAvg, ratingCount, List.of());
    }

    public static ProductResponse toResponse(
            Product product,
            long soldCount,
            double ratingAvg,
            long ratingCount,
            List<ListPublicProductVariantsUseCase.PublicProductVariant> variants
    ) {
        List<ProductSpecResponse> specs = product.specs() == null
                ? List.of()
                : product.specs().stream()
                        .map(spec -> new ProductSpecResponse(spec.label(), spec.value()))
                        .toList();
        long safeCount = Math.max(0L, ratingCount);
        return ProductResponse.builder()
                .id(String.valueOf(product.id()))
                .slug(product.slug())
                .name(product.name())
                .category(product.category())
                .price(product.price())
                .originalPrice(product.originalPrice())
                .image(product.image())
                .shortDescription(product.shortDescription())
                .status(product.status().name())
                .soldCount(Math.max(0L, soldCount))
                .ratingAvg(safeCount < 1 ? 0d : Math.round(Math.max(0d, ratingAvg) * 10d) / 10d)
                .ratingCount(safeCount)
                .specs(specs)
                .variants(toVariantResponses(variants))
                .build();
    }

    private static List<ProductVariantResponse> toVariantResponses(
            List<ListPublicProductVariantsUseCase.PublicProductVariant> variants
    ) {
        if (variants == null || variants.isEmpty()) {
            return List.of();
        }
        return variants.stream()
                .map(variant -> ProductVariantResponse.builder()
                        .id(variant.id())
                        .storage(variant.storage())
                        .color(variant.color())
                        .colorName(variant.colorName())
                        .stock(variant.stock())
                        .unitPrice(variant.unitPrice())
                        .originalPrice(variant.originalPrice())
                        .image(variant.image())
                        .build())
                .toList();
    }

    static CategoryResponse toResponse(Category category) {
        return new CategoryResponse(category.slug(), category.label());
    }

    static CreateProductCommand toCreateCommand(UpsertProductRequest request) {
        return new CreateProductCommand(
                request.getSlug(),
                request.getName(),
                request.getCategory(),
                request.getPrice(),
                request.getOriginalPrice(),
                request.getImage(),
                request.getShortDescription(),
                toSpecs(request.getSpecs()),
                toVariantDrafts(request.getVariants())
        );
    }

    static UpdateProductCommand toUpdateCommand(Long productId, UpsertProductRequest request) {
        return new UpdateProductCommand(
                productId,
                request.getSlug(),
                request.getName(),
                request.getCategory(),
                request.getPrice(),
                request.getOriginalPrice(),
                request.getImage(),
                request.getShortDescription(),
                toSpecs(request.getSpecs()),
                toVariantDrafts(request.getVariants())
        );
    }

    private static List<ProductVariantDraft> toVariantDrafts(List<ProductVariantRequest> variants) {
        if (variants == null || variants.isEmpty()) {
            return List.of();
        }
        return variants.stream()
                .map(variant -> new ProductVariantDraft(
                        variant.getStorage(),
                        variant.getColor(),
                        variant.getColorName(),
                        variant.getStock(),
                        variant.getUnitPrice(),
                        variant.getOriginalPrice(),
                        variant.getImage()
                ))
                .toList();
    }

    private static List<ProductSpec> toSpecs(List<ProductSpecRequest> specs) {
        if (specs == null || specs.isEmpty()) {
            return List.of();
        }
        return specs.stream()
                .map(spec -> new ProductSpec(spec.getLabel(), spec.getValue()))
                .toList();
    }
}
