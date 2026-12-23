package backend.order.application.port.in.query;

import backend.order.domain.model.ShopOrder;

import java.util.List;

public interface ListAdminOrdersUseCase {
    List<ShopOrder> listAll(String status, String deliveryType, String query, String category);
}
