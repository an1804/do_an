package backend.order.domain.model;

import java.time.Instant;
import java.util.List;

public record ShopOrder(
        Long id,
        String code,
        OrderStatus status,
        DeliveryType deliveryType,
        PaymentMethod paymentMethod,
        SalesChannel salesChannel,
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
        Instant completedAt,
        Instant paidAt,
        String soldByEmail,
        boolean pointsRedeemed,
        List<OrderLine> items
) {
    public boolean isPos() {
        return salesChannel == SalesChannel.POS;
    }

    public boolean isPaid() {
        if (paymentMethod == PaymentMethod.STORE_CASH) {
            return true;
        }
        return paidAt != null;
    }
}
