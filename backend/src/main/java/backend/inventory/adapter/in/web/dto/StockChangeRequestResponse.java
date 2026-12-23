package backend.inventory.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.Instant;

@Getter
@Builder
public class StockChangeRequestResponse {
    private String id;
    private String variantId;
    private String productId;
    private String productName;
    private String productSlug;
    private String category;
    private String sku;
    private String storage;
    private String color;
    private String colorName;
    private String requestedByEmail;
    private int stockBefore;
    private int requestedStock;
    private int quantityDelta;
    private int currentStock;
    private int appliedStock;
    private String status;
    private String reviewedByEmail;
    private Instant reviewedAt;
    private String reviewNote;
    private Instant createdAt;
}
