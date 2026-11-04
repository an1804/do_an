package backend.order.application.port.in.command;

public record CreatePosSaleItemCommand(
        Long variantId,
        int quantity
) {
}
