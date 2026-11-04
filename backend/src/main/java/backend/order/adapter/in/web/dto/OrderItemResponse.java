package backend.order.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class OrderItemResponse {
    private String productId;
    private String productSlug;
    private String productName;
    private String productImage;
    private String storage;
    private String color;
    private String colorName;
    private int quantity;
    private long unitPrice;
    private long lineTotal;
}
