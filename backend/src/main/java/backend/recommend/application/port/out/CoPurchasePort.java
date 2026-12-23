package backend.recommend.application.port.out;

import backend.recommend.domain.model.CoPurchaseScore;

import java.util.List;

public interface CoPurchasePort {
    /**
     * Products that co-occur with {@code productId} on completed orders, unordered raw counts.
     */
    List<CoPurchaseScore> findCoPurchaseScores(Long productId, int fetchLimit);
}
