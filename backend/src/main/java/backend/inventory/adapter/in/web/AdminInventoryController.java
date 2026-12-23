package backend.inventory.adapter.in.web;

import backend.inventory.adapter.in.web.dto.InventoryItemResponse;
import backend.inventory.adapter.in.web.dto.ReviewStockRequest;
import backend.inventory.adapter.in.web.dto.StockChangeRequestResponse;
import backend.inventory.adapter.in.web.dto.UpdateStockRequest;
import backend.inventory.application.port.in.ApproveAdminStockRequestUseCase;
import backend.inventory.application.port.in.ListAdminInventoryUseCase;
import backend.inventory.application.port.in.RejectAdminStockRequestUseCase;
import backend.inventory.application.port.in.UpdateAdminVariantStockUseCase;
import backend.inventory.application.port.in.query.ListAdminStockRequestsUseCase;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockChangeRequestStatus;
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
@RequestMapping("/api/admin/inventory")
public class AdminInventoryController {

    private final ListAdminInventoryUseCase listAdminInventoryUseCase;
    private final UpdateAdminVariantStockUseCase updateAdminVariantStockUseCase;
    private final ListAdminStockRequestsUseCase listAdminStockRequestsUseCase;
    private final ApproveAdminStockRequestUseCase approveAdminStockRequestUseCase;
    private final RejectAdminStockRequestUseCase rejectAdminStockRequestUseCase;

    public AdminInventoryController(
            ListAdminInventoryUseCase listAdminInventoryUseCase,
            UpdateAdminVariantStockUseCase updateAdminVariantStockUseCase,
            ListAdminStockRequestsUseCase listAdminStockRequestsUseCase,
            ApproveAdminStockRequestUseCase approveAdminStockRequestUseCase,
            RejectAdminStockRequestUseCase rejectAdminStockRequestUseCase
    ) {
        this.listAdminInventoryUseCase = listAdminInventoryUseCase;
        this.updateAdminVariantStockUseCase = updateAdminVariantStockUseCase;
        this.listAdminStockRequestsUseCase = listAdminStockRequestsUseCase;
        this.approveAdminStockRequestUseCase = approveAdminStockRequestUseCase;
        this.rejectAdminStockRequestUseCase = rejectAdminStockRequestUseCase;
    }

    @GetMapping("/stock-requests")
    public List<StockChangeRequestResponse> stockRequests(
            @RequestParam(required = false, defaultValue = "PENDING") String status,
            @RequestParam(required = false, defaultValue = "50") int limit
    ) {
        return listAdminStockRequestsUseCase.list(parseStatus(status), limit).stream()
                .map(StockChangeRequestWebMapper::toResponse)
                .toList();
    }

    @PostMapping("/stock-requests/{requestId}/approve")
    public StockChangeRequestResponse approve(
            Authentication authentication,
            @PathVariable Long requestId,
            @RequestBody(required = false) ReviewStockRequest request
    ) {
        return StockChangeRequestWebMapper.toResponse(approveAdminStockRequestUseCase.approve(
                authentication.getName(),
                requestId,
                request == null ? null : request.getNote()
        ));
    }

    @PostMapping("/stock-requests/{requestId}/reject")
    public StockChangeRequestResponse reject(
            Authentication authentication,
            @PathVariable Long requestId,
            @RequestBody(required = false) ReviewStockRequest request
    ) {
        return StockChangeRequestWebMapper.toResponse(rejectAdminStockRequestUseCase.reject(
                authentication.getName(),
                requestId,
                request == null ? null : request.getNote()
        ));
    }

    @GetMapping
    public List<InventoryItemResponse> list(
            @RequestParam(required = false) String q,
            @RequestParam(required = false, defaultValue = "false") boolean lowStockOnly
    ) {
        return listAdminInventoryUseCase.list(q, lowStockOnly).stream()
                .map(AdminInventoryController::toResponse)
                .toList();
    }

    @PutMapping("/{variantId}/stock")
    public InventoryItemResponse updateStock(
            Authentication authentication,
            @PathVariable Long variantId,
            @RequestBody @Valid UpdateStockRequest request
    ) {
        return toResponse(updateAdminVariantStockUseCase.updateStock(
                variantId,
                request.getStock(),
                authentication.getName()
        ));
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

    private static StockChangeRequestStatus parseStatus(String status) {
        if (status == null || status.isBlank() || "ALL".equalsIgnoreCase(status.trim())) {
            return null;
        }
        try {
            return StockChangeRequestStatus.valueOf(status.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            return StockChangeRequestStatus.PENDING;
        }
    }
}
