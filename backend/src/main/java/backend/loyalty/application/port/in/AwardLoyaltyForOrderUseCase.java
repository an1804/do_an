package backend.loyalty.application.port.in;

import backend.order.domain.model.ShopOrder;

public interface AwardLoyaltyForOrderUseCase {
    long awardIfEligible(ShopOrder order);

    /**
     * Credits completed guest orders after the phone registers a customer account.
     */
    long backfillCompletedOrders(String phone);
}
