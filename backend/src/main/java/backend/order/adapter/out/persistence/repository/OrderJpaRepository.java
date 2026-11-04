package backend.order.adapter.out.persistence.repository;

import backend.order.adapter.out.persistence.entity.OrderEntity;
import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface OrderJpaRepository extends JpaRepository<OrderEntity, Long> {
    boolean existsByCode(String code);

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.code = :code
            """)
    Optional<OrderEntity> findByCodeWithItems(@Param("code") String code);

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.id in (
                select oi.order.id from OrderItemEntity oi, ProductEntity p
                where oi.productId = p.id and p.seller.id = :sellerId
            )
              and (:status is null or o.status = :status)
              and (:deliveryType is null or o.deliveryType = :deliveryType)
            order by o.createdAt desc
            """)
    List<OrderEntity> findSellerOrders(
            @Param("sellerId") Long sellerId,
            @Param("status") OrderStatus status,
            @Param("deliveryType") DeliveryType deliveryType
    );

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.code = :code
              and o.id in (
                select oi.order.id from OrderItemEntity oi, ProductEntity p
                where oi.productId = p.id and p.seller.id = :sellerId
              )
            """)
    Optional<OrderEntity> findSellerOrderByCode(
            @Param("sellerId") Long sellerId,
            @Param("code") String code
    );
}
