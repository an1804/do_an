package backend.order.adapter.out.persistence.repository;

import backend.order.adapter.out.persistence.entity.OrderEntity;
import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface OrderJpaRepository extends JpaRepository<OrderEntity, Long> {
    boolean existsByCode(String code);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE OrderEntity o
            SET o.loyaltyAwarded = true
            WHERE o.id = :orderId
              AND o.loyaltyAwarded = false
            """)
    int markLoyaltyAwarded(@Param("orderId") Long orderId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE OrderEntity o
            SET o.pointsRedeemed = true
            WHERE o.id = :orderId
              AND o.pointsRedeemed = false
            """)
    int markPointsRedeemed(@Param("orderId") Long orderId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE OrderEntity o
            SET o.pointsRedeemed = false
            WHERE o.id = :orderId
              AND o.pointsRedeemed = true
            """)
    int clearPointsRedeemed(@Param("orderId") Long orderId);

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.code = :code
            """)
    Optional<OrderEntity> findByCodeWithItems(@Param("code") String code);

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.customerPhone = :phone
              and (:noStatusFilter = true or o.status in :statuses)
            order by o.createdAt desc
            """)
    List<OrderEntity> findByCustomerPhone(
            @Param("phone") String phone,
            @Param("noStatusFilter") boolean noStatusFilter,
            @Param("statuses") List<OrderStatus> statuses
    );

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.customerPhone = :phone
              and o.status = :status
              and o.paymentMethod = :paymentMethod
              and o.paidAt is null
            order by o.createdAt desc
            """)
    List<OrderEntity> findUnpaidQrPendingByPhone(
            @Param("phone") String phone,
            @Param("status") OrderStatus status,
            @Param("paymentMethod") PaymentMethod paymentMethod
    );

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.status = :status
              and o.paymentMethod = :paymentMethod
              and o.paidAt is null
              and o.createdAt < :cutoff
            order by o.createdAt asc
            """)
    List<OrderEntity> findUnpaidQrPendingCreatedBefore(
            @Param("status") OrderStatus status,
            @Param("paymentMethod") PaymentMethod paymentMethod,
            @Param("cutoff") Instant cutoff
    );

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE OrderEntity o
            SET o.status = :cancelled
            WHERE o.id = :orderId
              AND o.status in :openStatuses
            """)
    int cancelIfOpen(
            @Param("orderId") Long orderId,
            @Param("cancelled") OrderStatus cancelled,
            @Param("openStatuses") List<OrderStatus> openStatuses
    );

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE OrderEntity o
            SET o.status = :cancelled
            WHERE o.id = :orderId
              AND o.status in :openStatuses
              AND o.paidAt is null
            """)
    int cancelIfUnpaidOpen(
            @Param("orderId") Long orderId,
            @Param("cancelled") OrderStatus cancelled,
            @Param("openStatuses") List<OrderStatus> openStatuses
    );

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE OrderEntity o
            SET o.paidAt = :paidAt
            WHERE o.id = :orderId
              AND o.paidAt is null
              AND o.status <> :cancelled
            """)
    int markPaidAt(
            @Param("orderId") Long orderId,
            @Param("paidAt") Instant paidAt,
            @Param("cancelled") OrderStatus cancelled
    );

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE OrderEntity o
            SET o.status = :next
            WHERE o.id = :orderId
              AND o.status = :current
            """)
    int updateStatusIfCurrent(
            @Param("orderId") Long orderId,
            @Param("current") OrderStatus current,
            @Param("next") OrderStatus next
    );

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.id in (
                select oi.order.id from OrderItemEntity oi, ProductEntity p
                where oi.productId = p.id and p.seller.id = :sellerId
                  and (:categorySlug is null or p.category.slug = :categorySlug)
            )
              and (:noStatusFilter = true or o.status in :statuses)
              and (:deliveryType is null or o.deliveryType = :deliveryType)
            order by o.createdAt desc
            """)
    List<OrderEntity> findSellerOrders(
            @Param("sellerId") Long sellerId,
            @Param("noStatusFilter") boolean noStatusFilter,
            @Param("statuses") List<OrderStatus> statuses,
            @Param("deliveryType") DeliveryType deliveryType,
            @Param("categorySlug") String categorySlug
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

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.id in (
                select oi.order.id from OrderItemEntity oi, ProductEntity p
                where oi.productId = p.id and p.seller.id = :sellerId
            )
              and o.soldByEmail is not null
              and lower(o.soldByEmail) = lower(:soldByEmail)
            order by o.createdAt desc
            """)
    List<OrderEntity> findSellerOrdersBySoldBy(
            @Param("sellerId") Long sellerId,
            @Param("soldByEmail") String soldByEmail
    );

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where o.id in (
                select oi.order.id from OrderItemEntity oi, ProductEntity p
                where oi.productId = p.id and p.seller.id = :sellerId
            )
              and o.status = :status
              and o.createdAt >= :fromInclusive
              and o.createdAt < :toExclusive
            order by o.createdAt desc
            """)
    List<OrderEntity> findSellerCompletedOrdersBetween(
            @Param("sellerId") Long sellerId,
            @Param("status") OrderStatus status,
            @Param("fromInclusive") Instant fromInclusive,
            @Param("toExclusive") Instant toExclusive
    );

    @Query("""
            select distinct o from OrderEntity o
            left join fetch o.items
            where (:noStatusFilter = true or o.status in :statuses)
              and (:deliveryType is null or o.deliveryType = :deliveryType)
              and (:categorySlug is null or o.id in (
                    select oi.order.id from OrderItemEntity oi, ProductEntity p
                    where oi.productId = p.id and p.category.slug = :categorySlug
              ))
              and (
                :queryBlank = true
                or lower(o.code) like concat('%', lower(:query), '%')
                or lower(o.customerName) like concat('%', lower(:query), '%')
                or o.customerPhone like concat('%', :query, '%')
              )
            order by o.createdAt desc
            """)
    List<OrderEntity> findAllFiltered(
            @Param("noStatusFilter") boolean noStatusFilter,
            @Param("statuses") List<OrderStatus> statuses,
            @Param("deliveryType") DeliveryType deliveryType,
            @Param("queryBlank") boolean queryBlank,
            @Param("query") String query,
            @Param("categorySlug") String categorySlug
    );

    @Query("""
            select coalesce(sum(o.total), 0) from OrderEntity o
            where o.customerPhone = :phone
              and o.status = :status
            """)
    long sumTotalByPhoneAndStatus(
            @Param("phone") String phone,
            @Param("status") OrderStatus status
    );

    @Query("""
            select coalesce(sum(oi.quantity), 0)
            from OrderItemEntity oi
            where oi.productId = :productId
              and oi.order.status = :status
            """)
    long sumQuantityByProductIdAndStatus(
            @Param("productId") Long productId,
            @Param("status") OrderStatus status
    );

    @Query(value = """
            SELECT oi2.product_id AS productId, COUNT(DISTINCT oi2.order_id) AS pairCount
            FROM shop_order_item oi1
            INNER JOIN shop_order_item oi2
              ON oi1.order_id = oi2.order_id
             AND oi1.product_id <> oi2.product_id
            INNER JOIN shop_order o ON o.id = oi1.order_id
            WHERE oi1.product_id = :productId
              AND o.status = :status
            GROUP BY oi2.product_id
            ORDER BY pairCount DESC
            LIMIT :limit
            """, nativeQuery = true)
    List<Object[]> findCoPurchaseScores(
            @Param("productId") Long productId,
            @Param("status") String status,
            @Param("limit") int limit
    );
}
