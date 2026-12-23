package backend.order.application.port.in.command;

import java.util.List;

public record CreateOrderCommand(
        String deliveryType,
        String paymentMethod,
        String customerTitle,
        String customerName,
        String customerPhone,
        String city,
        String district,
        String address,
        String voucherCode,
        boolean usePoints,
        List<CreateOrderItemCommand> items,
        String buyerEmail,
        String buyerRole
) {
}
