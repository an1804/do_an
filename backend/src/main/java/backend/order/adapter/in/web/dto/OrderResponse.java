package backend.order.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.Instant;
import java.util.List;

@Getter
@Builder
public class OrderResponse {
    private String code;
    private String status;
    private String deliveryType;
    private String paymentMethod;
    /** ONLINE | POS — how the order was created (not soldByEmail). */
    private String salesChannel;
    private String customerTitle;
    private String customerName;
    private String customerPhone;
    private String city;
    private String district;
    private String address;
    private String voucherCode;
    private long subtotal;
    private long voucherDiscount;
    private long pointsDiscount;
    private long total;
    private Instant createdAt;
    private Instant paidAt;
    private boolean paid;
    private String soldByEmail;
    private List<OrderItemResponse> items;
}
