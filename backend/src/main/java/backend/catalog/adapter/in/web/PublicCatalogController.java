package backend.catalog.adapter.in.web;

import backend.catalog.adapter.in.web.dto.CategoryResponse;
import backend.catalog.adapter.in.web.dto.ProductResponse;
import backend.catalog.application.port.in.query.GetPublicProductUseCase;
import backend.catalog.application.port.in.query.ListCategoriesUseCase;
import backend.catalog.application.port.in.query.ListPublicProductsUseCase;
import backend.catalog.domain.model.Product;
import backend.inventory.application.port.in.query.ListPublicProductVariantsUseCase;
import backend.order.application.port.out.ProductSalesPort;
import backend.review.application.port.out.ProductRatingPort;
import backend.review.domain.model.ProductRatingSummary;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PublicCatalogController {

    private final ListPublicProductsUseCase listPublicProductsUseCase;
    private final GetPublicProductUseCase getPublicProductUseCase;
    private final ListCategoriesUseCase listCategoriesUseCase;
    private final ProductSalesPort productSalesPort;
    private final ProductRatingPort productRatingPort;
    private final ListPublicProductVariantsUseCase listPublicProductVariantsUseCase;

    public PublicCatalogController(
            ListPublicProductsUseCase listPublicProductsUseCase,
            GetPublicProductUseCase getPublicProductUseCase,
            ListCategoriesUseCase listCategoriesUseCase,
            ProductSalesPort productSalesPort,
            ProductRatingPort productRatingPort,
            ListPublicProductVariantsUseCase listPublicProductVariantsUseCase
    ) {
        this.listPublicProductsUseCase = listPublicProductsUseCase;
        this.getPublicProductUseCase = getPublicProductUseCase;
        this.listCategoriesUseCase = listCategoriesUseCase;
        this.productSalesPort = productSalesPort;
        this.productRatingPort = productRatingPort;
        this.listPublicProductVariantsUseCase = listPublicProductVariantsUseCase;
    }

    @GetMapping("/api/categories")
    public List<CategoryResponse> categories() {
        return listCategoriesUseCase.listCategories().stream()
                .map(CatalogWebMapper::toResponse)
                .toList();
    }

    @GetMapping("/api/products")
    public List<ProductResponse> products(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String q
    ) {
        List<Product> products = listPublicProductsUseCase.listPublic(category, q);
        var variants = listPublicProductVariantsUseCase.listForProducts(products);
        return products.stream()
                .map(product -> toPublicResponse(product, variants.getOrDefault(product.id(), List.of())))
                .toList();
    }

    @GetMapping("/api/products/{slug}")
    public ProductResponse product(@PathVariable String slug) {
        Product product = getPublicProductUseCase.getPublicBySlug(slug);
        return toPublicResponse(product, listPublicProductVariantsUseCase.listByProductId(product.id()));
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
