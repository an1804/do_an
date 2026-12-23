package backend.recommend.adapter.in.web;

import backend.catalog.adapter.in.web.CatalogWebMapper;
import backend.catalog.adapter.in.web.dto.ProductResponse;
import backend.catalog.domain.model.Product;
import backend.inventory.application.port.in.query.ListPublicProductVariantsUseCase;
import backend.order.application.port.out.ProductSalesPort;
import backend.recommend.application.port.in.query.GetCompatibleAccessoriesUseCase;
import backend.recommend.application.port.in.query.GetFrequentlyBoughtTogetherUseCase;
import backend.recommend.application.port.in.query.GetSimilarProductsUseCase;
import backend.review.application.port.out.ProductRatingPort;
import backend.review.domain.model.ProductRatingSummary;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PublicRecommendController {

    private final GetFrequentlyBoughtTogetherUseCase getFrequentlyBoughtTogetherUseCase;
    private final GetCompatibleAccessoriesUseCase getCompatibleAccessoriesUseCase;
    private final GetSimilarProductsUseCase getSimilarProductsUseCase;
    private final ProductSalesPort productSalesPort;
    private final ProductRatingPort productRatingPort;
    private final ListPublicProductVariantsUseCase listPublicProductVariantsUseCase;

    public PublicRecommendController(
            GetFrequentlyBoughtTogetherUseCase getFrequentlyBoughtTogetherUseCase,
            GetCompatibleAccessoriesUseCase getCompatibleAccessoriesUseCase,
            GetSimilarProductsUseCase getSimilarProductsUseCase,
            ProductSalesPort productSalesPort,
            ProductRatingPort productRatingPort,
            ListPublicProductVariantsUseCase listPublicProductVariantsUseCase
    ) {
        this.getFrequentlyBoughtTogetherUseCase = getFrequentlyBoughtTogetherUseCase;
        this.getCompatibleAccessoriesUseCase = getCompatibleAccessoriesUseCase;
        this.getSimilarProductsUseCase = getSimilarProductsUseCase;
        this.productSalesPort = productSalesPort;
        this.productRatingPort = productRatingPort;
        this.listPublicProductVariantsUseCase = listPublicProductVariantsUseCase;
    }

    @GetMapping("/api/products/{slug}/frequently-bought-together")
    public List<ProductResponse> frequentlyBoughtTogether(
            @PathVariable String slug,
            @RequestParam(required = false, defaultValue = "8") int limit
    ) {
        return toPublicResponses(getFrequentlyBoughtTogetherUseCase.frequentlyBoughtTogether(slug, limit));
    }

    /** Layer 2: accessories whose Tương thích matches the device model. */
    @GetMapping("/api/products/{slug}/compatible-accessories")
    public List<ProductResponse> compatibleAccessories(
            @PathVariable String slug,
            @RequestParam(required = false, defaultValue = "8") int limit
    ) {
        return toPublicResponses(getCompatibleAccessoriesUseCase.compatibleAccessories(slug, limit));
    }

    /** Same category, same price band, diversified by brand. */
    @GetMapping("/api/products/{slug}/similar")
    public List<ProductResponse> similarProducts(
            @PathVariable String slug,
            @RequestParam(required = false, defaultValue = "8") int limit
    ) {
        return toPublicResponses(getSimilarProductsUseCase.similarProducts(slug, limit));
    }

    private List<ProductResponse> toPublicResponses(List<Product> products) {
        var variants = listPublicProductVariantsUseCase.listForProducts(products);
        return products.stream()
                .map(product -> toPublicResponse(product, variants.getOrDefault(product.id(), List.of())))
                .toList();
    }

    private ProductResponse toPublicResponse(
            Product product,
            List<ListPublicProductVariantsUseCase.PublicProductVariant> variants
    ) {
        long sold = product.id() == null ? 0L : productSalesPort.completedQuantitySold(product.id());
        ProductRatingSummary rating = product.id() == null
                ? ProductRatingSummary.empty()
                : productRatingPort.summaryForProduct(product.id());
        return CatalogWebMapper.toResponse(product, sold, rating.average(), rating.count(), variants);
    }
}
