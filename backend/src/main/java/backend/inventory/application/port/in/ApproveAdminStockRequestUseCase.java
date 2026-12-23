package backend.inventory.application.port.in;

import backend.inventory.domain.model.StockChangeRequest;

public interface ApproveAdminStockRequestUseCase {
    StockChangeRequest approve(String adminEmail, Long requestId, String note);
}
