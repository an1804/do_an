package backend.order.application.port.in;

import backend.order.domain.model.ShopOrder;

public interface UpdateSellerOrderStatusUseCase {
    ShopOrder updateStatus(String sellerEmail, String code, String nextStatus);
}
