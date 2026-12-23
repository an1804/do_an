package backend.order.application.port.in.query;

import backend.order.domain.model.ShopOrder;

import java.util.List;

public interface ListCustomerOrdersUseCase {
    List<ShopOrder> listForCustomer(String customerEmail, String status);
}
