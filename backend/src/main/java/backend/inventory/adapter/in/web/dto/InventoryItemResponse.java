package backend.inventory.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class InventoryItemResponse {
    private String id;
    private String productId;
    private String productName;
    private String productSlug;
    private String productImage;
    private String category;
    private String sku;
    private String storage;
    private String color;
    private String colorName;
    private int stock;
    private long unitPrice;
    private boolean lowStock;
    private String stockStatus;
}
