package backend.inventory.application.port.out;

import backend.inventory.domain.model.StockChangeRequest;
import backend.inventory.domain.model.StockChangeRequestStatus;

import java.util.List;
import java.util.Optional;

public interface StockChangeRequestPort {

    StockChangeRequest createPending(
            Long sellerId,
            Long variantId,
            String requestedByEmail,
            int stockBefore,
            int requestedStock,
            int quantityDelta
    );

    Optional<StockChangeRequest> findById(Long sellerId, Long requestId);

    Optional<StockChangeRequest> findPendingByVariant(Long sellerId, Long variantId);

    List<StockChangeRequest> listBySeller(Long sellerId, StockChangeRequestStatus status, int limit);

    StockChangeRequest markReviewed(
            Long requestId,
            StockChangeRequestStatus status,
            String reviewedByEmail,
            String reviewNote
    );

    int cancelPendingForVariant(Long sellerId, Long variantId, String reviewedByEmail, String reviewNote);
}
