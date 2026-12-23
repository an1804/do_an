package backend.catalog.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ProductVariantResponse {
    private Long id;
    private String storage;
    private String color;
    private String colorName;
    private int stock;
    private long unitPrice;
    private Long originalPrice;
    private String image;
}
