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
    private String category;
    private String storage;
    private String color;
    private String colorName;
    private int stock;
    private long unitPrice;
    private boolean lowStock;
}
