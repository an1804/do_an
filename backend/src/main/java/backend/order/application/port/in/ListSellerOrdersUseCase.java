package backend.order.application.port.in;

import backend.order.domain.model.ShopOrder;

import java.util.List;

public interface ListSellerOrdersUseCase {
    List<ShopOrder> list(String sellerEmail, String status, String deliveryType);
}
