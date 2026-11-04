package backend.order.application.port.in.command;

import java.util.List;

public record CreatePosSaleCommand(
        String sellerEmail,
        String paymentMethod,
        String customerTitle,
        String customerName,
        String customerPhone,
        String storeName,
        List<CreatePosSaleItemCommand> items
) {
}
