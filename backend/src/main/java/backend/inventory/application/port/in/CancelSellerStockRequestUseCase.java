package backend.inventory.application.port.in;

import backend.inventory.domain.model.StockChangeRequest;

public interface CancelSellerStockRequestUseCase {
    StockChangeRequest cancel(String sellerEmail, Long requestId);
}
