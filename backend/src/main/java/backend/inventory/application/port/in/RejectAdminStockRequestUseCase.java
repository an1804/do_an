package backend.inventory.application.port.in;

import backend.inventory.domain.model.StockChangeRequest;

public interface RejectAdminStockRequestUseCase {
    StockChangeRequest reject(String adminEmail, Long requestId, String note);
}
