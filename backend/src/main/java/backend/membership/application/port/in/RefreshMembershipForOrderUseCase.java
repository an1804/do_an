package backend.membership.application.port.in;

import backend.order.domain.model.ShopOrder;

public interface RefreshMembershipForOrderUseCase {
    void refreshIfEligible(ShopOrder order);
}
