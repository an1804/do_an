package backend.order.adapter.out.persistence;

import backend.order.adapter.out.persistence.entity.OrderEntity;
import backend.order.adapter.out.persistence.entity.OrderItemEntity;
import backend.order.domain.model.OrderLine;
import backend.order.domain.model.PaymentMethod;
import backend.order.domain.model.ShopOrder;

import java.util.ArrayList;
import java.util.List;

final class OrderPersistenceMapper {

    private OrderPersistenceMapper() {
    }

    static OrderEntity toNewEntity(ShopOrder order) {
        OrderEntity entity = new OrderEntity();
        entity.setCode(order.code());
        entity.setStatus(order.status());
        entity.setDeliveryType(order.deliveryType());
        entity.setPaymentMethod(order.paymentMethod());
        entity.setCustomerTitle(order.customerTitle());
        entity.setCustomerName(order.customerName());
        entity.setCustomerPhone(order.customerPhone());
        entity.setCity(order.city());
        entity.setDistrict(order.district());
        entity.setAddress(order.address());
        entity.setVoucherCode(order.voucherCode());
        entity.setSubtotal(order.subtotal());
        entity.setVoucherDiscount(order.voucherDiscount());
        entity.setPointsDiscount(order.pointsDiscount());
        entity.setTotal(order.total());
        entity.setCreatedAt(order.createdAt());

        List<OrderItemEntity> items = new ArrayList<>();
        for (OrderLine line : order.items()) {
            OrderItemEntity item = new OrderItemEntity();
            item.setOrder(entity);
            item.setProductId(line.productId());
            item.setProductSlug(line.productSlug());
            item.setProductName(line.productName());
            item.setProductImage(line.productImage());
            item.setStorage(line.storage());
            item.setColor(line.color());
            item.setColorName(line.colorName());
            item.setQuantity(line.quantity());
            item.setUnitPrice(line.unitPrice());
            item.setLineTotal(line.lineTotal());
            items.add(item);
        }
        entity.setItems(items);
        return entity;
    }

    static ShopOrder toDomain(OrderEntity entity) {
        List<OrderLine> items = entity.getItems() == null
                ? List.of()
                : entity.getItems().stream()
                        .map(item -> new OrderLine(
                                item.getId(),
                                item.getProductId(),
                                item.getProductSlug(),
                                item.getProductName(),
                                item.getProductImage(),
                                item.getStorage(),
                                item.getColor(),
                                item.getColorName(),
                                item.getQuantity(),
                                item.getUnitPrice(),
                                item.getLineTotal()
                        ))
                        .toList();
        return new ShopOrder(
                entity.getId(),
                entity.getCode(),
                entity.getStatus(),
                entity.getDeliveryType(),
                entity.getPaymentMethod() == null ? PaymentMethod.QR_TRANSFER : entity.getPaymentMethod(),
                entity.getCustomerTitle(),
                entity.getCustomerName(),
                entity.getCustomerPhone(),
                entity.getCity(),
                entity.getDistrict(),
                entity.getAddress(),
                entity.getVoucherCode(),
                entity.getSubtotal(),
                entity.getVoucherDiscount(),
                entity.getPointsDiscount(),
                entity.getTotal(),
                entity.getCreatedAt(),
                items
        );
    }
}
