package backend.order.application.port.out;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.ShopOrder;

import java.util.List;
import java.util.Optional;

public interface OrderPort {
    ShopOrder save(ShopOrder order);

    Optional<ShopOrder> findByCode(String code);

    boolean existsByCode(String code);

    List<ShopOrder> findSellerOrders(Long sellerId, OrderStatus status, DeliveryType deliveryType);

    Optional<ShopOrder> findSellerOrderByCode(Long sellerId, String code);

    ShopOrder updateStatus(Long orderId, OrderStatus status);
}
