package backend.order.application.port.in.query;

import backend.order.domain.model.ShopOrder;

import java.util.List;

public interface ListSellerOrdersUseCase {
    /**
     * @param mine {@code sold} = POS sold by current seller; null/blank = all shop orders
     * @param category product category slug (phone, laptop, …); null/blank = all
     */
    List<ShopOrder> list(String sellerEmail, String status, String deliveryType, String mine, String category);
}
