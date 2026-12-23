package backend.inventory.application.port.in;

import backend.inventory.domain.model.StockChangeRequest;

public interface CreateSellerStockRequestUseCase {
    StockChangeRequest create(String sellerEmail, Long variantId, int requestedStock);
}
