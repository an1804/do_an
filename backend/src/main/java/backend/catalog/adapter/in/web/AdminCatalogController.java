package backend.catalog.adapter.in.web;

import backend.catalog.adapter.in.web.dto.ProductResponse;
import backend.catalog.adapter.in.web.dto.UpsertProductRequest;
import backend.catalog.application.port.in.CreateProductUseCase;
import backend.catalog.application.port.in.HideProductUseCase;
import backend.catalog.application.port.in.query.ListAdminProductsUseCase;
import backend.catalog.application.port.in.UpdateProductUseCase;
import backend.catalog.domain.model.Product;
import backend.inventory.application.port.in.query.ListPublicProductVariantsUseCase;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
public class AdminCatalogController {

    private final ListAdminProductsUseCase listAdminProductsUseCase;
    private final CreateProductUseCase createProductUseCase;
    private final UpdateProductUseCase updateProductUseCase;
    private final HideProductUseCase hideProductUseCase;
    private final ListPublicProductVariantsUseCase listPublicProductVariantsUseCase;

    public AdminCatalogController(
            ListAdminProductsUseCase listAdminProductsUseCase,
            CreateProductUseCase createProductUseCase,
            UpdateProductUseCase updateProductUseCase,
            HideProductUseCase hideProductUseCase,
            ListPublicProductVariantsUseCase listPublicProductVariantsUseCase
    ) {
        this.listAdminProductsUseCase = listAdminProductsUseCase;
        this.createProductUseCase = createProductUseCase;
        this.updateProductUseCase = updateProductUseCase;
        this.hideProductUseCase = hideProductUseCase;
        this.listPublicProductVariantsUseCase = listPublicProductVariantsUseCase;
    }

    @GetMapping
    public List<ProductResponse> list() {
        List<Product> products = listAdminProductsUseCase.listAll();
        var variants = listPublicProductVariantsUseCase.listForProducts(products);
        return products.stream()
                .map(product -> CatalogWebMapper.toResponse(
                        product,
                        0L,
                        0d,
                        0L,
                        variants.getOrDefault(product.id(), List.of())
                ))
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponse create(@RequestBody @Valid UpsertProductRequest request) {
        Product product = createProductUseCase.create(CatalogWebMapper.toCreateCommand(request));
        return CatalogWebMapper.toResponse(
                product,
                0L,
                0d,
                0L,
                listPublicProductVariantsUseCase.listByProductId(product.id())
        );
    }

    @PutMapping("/{id}")
    public ProductResponse update(@PathVariable Long id, @RequestBody @Valid UpsertProductRequest request) {
        Product product = updateProductUseCase.update(CatalogWebMapper.toUpdateCommand(id, request));
        return CatalogWebMapper.toResponse(
                product,
                0L,
                0d,
                0L,
                listPublicProductVariantsUseCase.listByProductId(product.id())
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void hide(@PathVariable Long id) {
        hideProductUseCase.hide(id);
    }
}
