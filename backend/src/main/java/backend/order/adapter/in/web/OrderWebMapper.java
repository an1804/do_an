package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.CreateOrderItemRequest;
import backend.order.adapter.in.web.dto.CreateOrderRequest;
import backend.order.adapter.in.web.dto.OrderItemResponse;
import backend.order.adapter.in.web.dto.OrderResponse;
import backend.order.application.port.in.command.CreateOrderCommand;
import backend.order.application.port.in.command.CreateOrderItemCommand;
import backend.order.domain.model.OrderLine;
import backend.order.domain.model.ShopOrder;

import java.util.List;

final class OrderWebMapper {

    private OrderWebMapper() {
    }

    static CreateOrderCommand toCommand(CreateOrderRequest request, String buyerEmail, String buyerRole) {
        List<CreateOrderItemCommand> items = request.getItems().stream()
                .map(OrderWebMapper::toItemCommand)
                .toList();
        return new CreateOrderCommand(
                request.getDeliveryType(),
                request.getPaymentMethod(),
                request.getCustomerTitle(),
                request.getCustomerName(),
                request.getCustomerPhone(),
                request.getCity(),
                request.getDistrict(),
                request.getAddress(),
                request.getVoucherCode(),
                request.isUsePoints(),
                items,
                buyerEmail,
                buyerRole
        );
    }

    private static CreateOrderItemCommand toItemCommand(CreateOrderItemRequest request) {
        return new CreateOrderItemCommand(
                request.getProductId(),
                request.getStorage(),
                request.getColor(),
                request.getColorName(),
                request.getQuantity(),
                request.getUnitPrice()
        );
    }

    static OrderResponse toResponse(ShopOrder order) {
        List<OrderItemResponse> items = order.items().stream()
                .map(OrderWebMapper::toItemResponse)
                .toList();
        return OrderResponse.builder()
                .code(order.code())
                .status(order.status().name())
                .deliveryType(order.deliveryType().name())
                .paymentMethod(order.paymentMethod().name())
                .salesChannel(order.salesChannel() == null ? "ONLINE" : order.salesChannel().name())
                .customerTitle(order.customerTitle())
                .customerName(order.customerName())
                .customerPhone(order.customerPhone())
                .city(order.city())
                .district(order.district())
                .address(order.address())
                .voucherCode(order.voucherCode())
                .subtotal(order.subtotal())
                .voucherDiscount(order.voucherDiscount())
                .pointsDiscount(order.pointsDiscount())
                .total(order.total())
                .createdAt(order.createdAt())
                .paidAt(order.paidAt())
                .paid(order.isPaid())
                .soldByEmail(order.soldByEmail())
                .items(items)
                .build();
    }

    private static OrderItemResponse toItemResponse(OrderLine line) {
        return OrderItemResponse.builder()
                .productId(String.valueOf(line.productId()))
                .productSlug(line.productSlug())
                .productName(line.productName())
                .productImage(line.productImage())
                .storage(line.storage())
                .color(line.color())
                .colorName(line.colorName())
                .quantity(line.quantity())
                .unitPrice(line.unitPrice())
                .lineTotal(line.lineTotal())
                .build();
    }
}
