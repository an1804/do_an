package backend.order.adapter.out.persistence;

import backend.order.adapter.out.persistence.entity.OrderEntity;
import backend.order.adapter.out.persistence.repository.OrderJpaRepository;
import backend.order.application.port.out.OrderPort;
import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.ShopOrder;
import backend.shared.exception.OrderException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Component
@Transactional(readOnly = true)
public class OrderPersistenceAdapter implements OrderPort {

    private final OrderJpaRepository orderJpaRepository;

    public OrderPersistenceAdapter(OrderJpaRepository orderJpaRepository) {
        this.orderJpaRepository = orderJpaRepository;
    }

    @Override
    @Transactional
    public ShopOrder save(ShopOrder order) {
        OrderEntity saved = orderJpaRepository.save(OrderPersistenceMapper.toNewEntity(order));
        return OrderPersistenceMapper.toDomain(saved);
    }

    @Override
    public Optional<ShopOrder> findByCode(String code) {
        return orderJpaRepository.findByCodeWithItems(code).map(OrderPersistenceMapper::toDomain);
    }

    @Override
    public boolean existsByCode(String code) {
        return orderJpaRepository.existsByCode(code);
    }

    @Override
    public List<ShopOrder> findSellerOrders(Long sellerId, OrderStatus status, DeliveryType deliveryType) {
        return orderJpaRepository.findSellerOrders(sellerId, status, deliveryType).stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<ShopOrder> findSellerOrderByCode(Long sellerId, String code) {
        return orderJpaRepository.findSellerOrderByCode(sellerId, code).map(OrderPersistenceMapper::toDomain);
    }

    @Override
    @Transactional
    public ShopOrder updateStatus(Long orderId, OrderStatus status) {
        OrderEntity entity = orderJpaRepository.findById(orderId)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
        entity.setStatus(status);
        return OrderPersistenceMapper.toDomain(orderJpaRepository.save(entity));
    }
}
