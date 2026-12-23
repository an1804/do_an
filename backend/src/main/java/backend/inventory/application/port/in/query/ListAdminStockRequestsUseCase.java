package backend.inventory.application.port.in.query;

import backend.inventory.domain.model.StockChangeRequest;
import backend.inventory.domain.model.StockChangeRequestStatus;

import java.util.List;

public interface ListAdminStockRequestsUseCase {
    List<StockChangeRequest> list(StockChangeRequestStatus status, int limit);
}
