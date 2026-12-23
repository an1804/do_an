package backend.order.application.port.in.command;

import java.util.List;

public record CreatePosSaleCommand(
        String sellerEmail,
        String paymentMethod,
        String customerTitle,
        String customerName,
        String customerPhone,
        String storeName,
        String voucherCode,
        List<CreatePosSaleItemCommand> items
) {
}
