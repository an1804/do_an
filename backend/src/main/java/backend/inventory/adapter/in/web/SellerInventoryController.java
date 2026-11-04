package backend.inventory.adapter.in.web;

import backend.inventory.adapter.in.web.dto.InventoryItemResponse;
import backend.inventory.adapter.in.web.dto.UpdateStockRequest;
import backend.inventory.application.port.in.ListSellerInventoryUseCase;
import backend.inventory.application.port.in.UpdateVariantStockUseCase;
import backend.inventory.domain.model.ProductVariant;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/inventory")
public class SellerInventoryController {

    private final ListSellerInventoryUseCase listSellerInventoryUseCase;
    private final UpdateVariantStockUseCase updateVariantStockUseCase;

    public SellerInventoryController(
            ListSellerInventoryUseCase listSellerInventoryUseCase,
            UpdateVariantStockUseCase updateVariantStockUseCase
    ) {
        this.listSellerInventoryUseCase = listSellerInventoryUseCase;
        this.updateVariantStockUseCase = updateVariantStockUseCase;
    }

    @GetMapping
    public List<InventoryItemResponse> list(
            Authentication authentication,
            @RequestParam(required = false) String q,
            @RequestParam(required = false, defaultValue = "false") boolean lowStockOnly
    ) {
        return listSellerInventoryUseCase.list(authentication.getName(), q, lowStockOnly).stream()
                .map(SellerInventoryController::toResponse)
                .toList();
    }

    @PutMapping("/{variantId}/stock")
    public InventoryItemResponse updateStock(
            Authentication authentication,
            @PathVariable Long variantId,
            @RequestBody @Valid UpdateStockRequest request
    ) {
        return toResponse(updateVariantStockUseCase.updateStock(
                authentication.getName(),
                variantId,
                request.getStock()
        ));
    }

    private static InventoryItemResponse toResponse(ProductVariant variant) {
        return InventoryItemResponse.builder()
                .id(String.valueOf(variant.id()))
                .productId(String.valueOf(variant.productId()))
                .productName(variant.productName())
                .productSlug(variant.productSlug())
                .category(variant.category())
                .storage(variant.storage())
                .color(variant.color())
                .colorName(variant.colorName())
                .stock(variant.stock())
                .unitPrice(variant.unitPrice())
                .lowStock(variant.stock() < 5)
                .build();
    }
}
