package backend.inventory.application.port.in.query;

import backend.inventory.domain.model.StockMovement;

import java.util.List;

public interface ListStockMovementsUseCase {
    List<StockMovement> list(String sellerEmail, Long variantId, int limit);
}
