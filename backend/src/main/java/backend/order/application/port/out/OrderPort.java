package backend.order.application.port.out;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.ShopOrder;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface OrderPort {
    ShopOrder save(ShopOrder order);

    Optional<ShopOrder> findByCode(String code);

    List<ShopOrder> findByCustomerPhone(String phone, List<OrderStatus> statuses);

    /** Unpaid online QR orders still in PENDING for this phone (newest first). */
    List<ShopOrder> findUnpaidQrPendingByPhone(String phone);

    /** Unpaid QR orders still PENDING, including POS, created before the cutoff. */
    List<ShopOrder> findUnpaidQrPendingCreatedBefore(Instant cutoff);

    boolean existsByCode(String code);

    List<ShopOrder> findSellerOrders(
            Long sellerId,
            List<OrderStatus> statuses,
            DeliveryType deliveryType,
            String categorySlug
    );

    List<ShopOrder> findSellerOrdersBySoldBy(Long sellerId, String soldByEmail);

    List<ShopOrder> findSellerCompletedOrdersBetween(Long sellerId, Instant fromInclusive, Instant toExclusive);

    Optional<ShopOrder> findSellerOrderByCode(Long sellerId, String code);

    ShopOrder updateStatus(Long orderId, OrderStatus status);

    /**
     * Updates status and, when {@code soldByEmailIfBlank} is non-blank and current soldBy is empty,
     * attributes the order to that staff (O2O store-pickup completion).
     */
    ShopOrder updateStatus(Long orderId, OrderStatus status, String soldByEmailIfBlank);

    /**
     * Moves an open order to CANCELLED once. Returns empty when another transaction already closed it.
     */
    Optional<ShopOrder> cancelIfOpen(Long orderId, boolean unpaidOnly);

    /**
     * Idempotent payment confirmation: sets paidAt when still null.
     * Online QR PENDING becomes PROCESSING; POS QR PENDING becomes COMPLETED.
     */
    ShopOrder markPaid(Long orderId, Instant paidAt);

    /**
     * Marks order as loyalty-awarded once. Returns true only on first successful mark.
     */
    boolean markLoyaltyAwarded(Long orderId);

    /**
     * Marks loyalty points for pointsDiscount as debited once. Returns true only on first mark.
     */
    boolean markPointsRedeemed(Long orderId);

    /**
     * Clears pointsRedeemed after a refund on cancel. Returns true if a row was updated.
     */
    boolean clearPointsRedeemed(Long orderId);

    List<ShopOrder> findAllOrders(
            List<OrderStatus> statuses,
            DeliveryType deliveryType,
            String query,
            String categorySlug
    );

    long sumCompletedTotalByPhone(String phone);
}
