package backend.catalog.adapter.in.web;

import backend.catalog.adapter.in.web.dto.ProductResponse;
import backend.catalog.application.port.in.query.ListSellerProductsUseCase;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/products")
public class SellerCatalogController {

    private final ListSellerProductsUseCase listSellerProductsUseCase;

    public SellerCatalogController(ListSellerProductsUseCase listSellerProductsUseCase) {
        this.listSellerProductsUseCase = listSellerProductsUseCase;
    }

    @GetMapping
    public List<ProductResponse> mine(Authentication authentication) {
        return listSellerProductsUseCase.listMine(authentication.getName()).stream()
                .map(CatalogWebMapper::toResponse)
                .toList();
    }
}
