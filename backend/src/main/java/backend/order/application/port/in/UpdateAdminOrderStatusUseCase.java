package backend.order.application.port.in;

import backend.order.domain.model.ShopOrder;

public interface UpdateAdminOrderStatusUseCase {
    ShopOrder updateStatus(String code, String nextStatus);
}
