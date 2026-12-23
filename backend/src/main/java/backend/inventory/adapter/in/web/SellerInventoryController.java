package backend.inventory.adapter.in.web;

import backend.inventory.adapter.in.web.dto.InventoryItemResponse;
import backend.inventory.adapter.in.web.dto.StockChangeRequestResponse;
import backend.inventory.adapter.in.web.dto.StockMovementResponse;
import backend.inventory.adapter.in.web.dto.UpdateStockRequest;
import backend.inventory.application.port.in.CancelSellerStockRequestUseCase;
import backend.inventory.application.port.in.CreateSellerStockRequestUseCase;
import backend.inventory.application.port.in.query.ListSellerInventoryUseCase;
import backend.inventory.application.port.in.query.ListSellerStockRequestsUseCase;
import backend.inventory.application.port.in.query.ListStockMovementsUseCase;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockChangeRequestStatus;
import backend.inventory.domain.model.StockMovement;
import backend.inventory.domain.service.InventoryStockPolicy;
import backend.inventory.domain.service.InventoryStockStatusPolicy;
import backend.inventory.domain.service.VariantSkuPolicy;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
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
    private final CreateSellerStockRequestUseCase createSellerStockRequestUseCase;
    private final ListSellerStockRequestsUseCase listSellerStockRequestsUseCase;
    private final CancelSellerStockRequestUseCase cancelSellerStockRequestUseCase;
    private final ListStockMovementsUseCase listStockMovementsUseCase;

    public SellerInventoryController(
            ListSellerInventoryUseCase listSellerInventoryUseCase,
            CreateSellerStockRequestUseCase createSellerStockRequestUseCase,
            ListSellerStockRequestsUseCase listSellerStockRequestsUseCase,
            CancelSellerStockRequestUseCase cancelSellerStockRequestUseCase,
            ListStockMovementsUseCase listStockMovementsUseCase
    ) {
        this.listSellerInventoryUseCase = listSellerInventoryUseCase;
        this.createSellerStockRequestUseCase = createSellerStockRequestUseCase;
        this.listSellerStockRequestsUseCase = listSellerStockRequestsUseCase;
        this.cancelSellerStockRequestUseCase = cancelSellerStockRequestUseCase;
        this.listStockMovementsUseCase = listStockMovementsUseCase;
    }

    @GetMapping("/stock-requests")
    public List<StockChangeRequestResponse> stockRequests(
            Authentication authentication,
            @RequestParam(required = false) String status,
            @RequestParam(required = false, defaultValue = "50") int limit
    ) {
        return listSellerStockRequestsUseCase.list(
                authentication.getName(),
                parseStatus(status),
                limit
        ).stream().map(StockChangeRequestWebMapper::toResponse).toList();
    }

    @PostMapping("/stock-requests/{requestId}/cancel")
    public StockChangeRequestResponse cancelStockRequest(
            Authentication authentication,
            @PathVariable Long requestId
    ) {
        return StockChangeRequestWebMapper.toResponse(
                cancelSellerStockRequestUseCase.cancel(authentication.getName(), requestId)
        );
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

    @GetMapping("/{variantId}/movements")
    public List<StockMovementResponse> movements(
            Authentication authentication,
            @PathVariable Long variantId,
            @RequestParam(required = false, defaultValue = "30") int limit
    ) {
        return listStockMovementsUseCase.list(authentication.getName(), variantId, limit).stream()
                .map(SellerInventoryController::toMovementResponse)
                .toList();
    }

    @PutMapping("/{variantId}/stock")
    public StockChangeRequestResponse updateStock(
            Authentication authentication,
            @PathVariable Long variantId,
            @RequestBody @Valid UpdateStockRequest request
    ) {
        return StockChangeRequestWebMapper.toResponse(createSellerStockRequestUseCase.create(
                authentication.getName(),
                variantId,
                request.getStock()
        ));
    }

    private static StockChangeRequestStatus parseStatus(String status) {
        if (status == null || status.isBlank()) {
            return null;
        }
        try {
            return StockChangeRequestStatus.valueOf(status.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            return null;
        }
    }

    private static InventoryItemResponse toResponse(ProductVariant variant) {
        return InventoryItemResponse.builder()
                .id(String.valueOf(variant.id()))
                .productId(String.valueOf(variant.productId()))
                .productName(variant.productName())
                .productSlug(variant.productSlug())
                .productImage(variant.productImage())
                .category(variant.category())
                .sku(VariantSkuPolicy.build(variant.productSlug(), variant.storage(), variant.colorName(), variant.id()))
                .storage(variant.storage())
                .color(variant.color())
                .colorName(variant.colorName())
                .stock(variant.stock())
                .unitPrice(variant.unitPrice())
                .lowStock(InventoryStockPolicy.isLowStock(variant.stock()))
                .stockStatus(InventoryStockStatusPolicy.statusOf(variant.stock()))
                .build();
    }

    private static StockMovementResponse toMovementResponse(StockMovement movement) {
        return StockMovementResponse.builder()
                .id(String.valueOf(movement.id()))
                .variantId(String.valueOf(movement.variantId()))
                .actorEmail(movement.actorEmail())
                .changeType(movement.changeType())
                .quantityDelta(movement.quantityDelta())
                .stockBefore(movement.stockBefore())
                .stockAfter(movement.stockAfter())
                .referenceCode(movement.referenceCode())
                .note(movement.note())
                .createdAt(movement.createdAt())
                .build();
    }
}
