package backend.inventory.adapter.in.web;

import backend.inventory.adapter.in.web.dto.StockChangeRequestResponse;
import backend.inventory.domain.model.StockChangeRequest;
import backend.inventory.domain.service.StockChangeApprovalPolicy;
import backend.inventory.domain.service.VariantSkuPolicy;

final class StockChangeRequestWebMapper {

    private StockChangeRequestWebMapper() {
    }

    static StockChangeRequestResponse toResponse(StockChangeRequest request) {
        int applied = request.status().isPending()
                ? StockChangeApprovalPolicy.appliedStock(
                        request.currentStock(),
                        request.stockBefore(),
                        request.requestedStock()
                )
                : request.currentStock();
        return StockChangeRequestResponse.builder()
                .id(String.valueOf(request.id()))
                .variantId(String.valueOf(request.variantId()))
                .productId(request.productId() == null ? "" : String.valueOf(request.productId()))
                .productName(request.productName())
                .productSlug(request.productSlug())
                .category(request.category())
                .sku(VariantSkuPolicy.build(request.productSlug(), request.storage(), request.colorName(), request.variantId()))
                .storage(request.storage())
                .color(request.color())
                .colorName(request.colorName())
                .requestedByEmail(request.requestedByEmail())
                .stockBefore(request.stockBefore())
                .requestedStock(request.requestedStock())
                .quantityDelta(request.quantityDelta())
                .currentStock(request.currentStock())
                .appliedStock(applied)
                .status(request.status().name())
                .reviewedByEmail(request.reviewedByEmail())
                .reviewedAt(request.reviewedAt())
                .reviewNote(request.reviewNote())
                .createdAt(request.createdAt())
                .build();
    }
}
