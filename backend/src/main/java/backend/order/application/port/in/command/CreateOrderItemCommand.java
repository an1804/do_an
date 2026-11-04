package backend.order.application.port.in.command;

public record CreateOrderItemCommand(
        String productId,
        String storage,
        String color,
        String colorName,
        int quantity,
        long unitPrice
) {
}
