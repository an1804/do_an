package backend.order.domain.model;

import java.time.Instant;
import java.util.List;

public record ShopOrder(
        Long id,
        String code,
        OrderStatus status,
        DeliveryType deliveryType,
        PaymentMethod paymentMethod,
        String customerTitle,
        String customerName,
        String customerPhone,
        String city,
        String district,
        String address,
        String voucherCode,
        long subtotal,
        long voucherDiscount,
        long pointsDiscount,
        long total,
        Instant createdAt,
        List<OrderLine> items
) {
}
