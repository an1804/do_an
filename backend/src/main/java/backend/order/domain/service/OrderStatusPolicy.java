package backend.order.domain.service;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;

/**
 * Allowed seller order status transitions by delivery type.
 *
 * <ul>
 *   <li>SHIP: PROCESSING/PENDING → SHIPPING → COMPLETED</li>
 *   <li>STORE: PROCESSING/PENDING → READY_FOR_PICKUP → COMPLETED</li>
 *   <li>CANCELLED only from PENDING/PROCESSING</li>
 *   <li>Paid QR orders cannot be cancelled until a refund flow exists</li>
 * </ul>
 */
public final class OrderStatusPolicy {

    private OrderStatusPolicy() {
    }

    public static boolean canTransition(OrderStatus current, OrderStatus next, DeliveryType deliveryType) {
        return canTransition(current, next, deliveryType, true, PaymentMethod.STORE_CASH);
    }

    /**
     * Unpaid orders may only be cancelled. Advancing requires payment to be confirmed.
     * Paid QR orders stay in the fulfillment flow.
     */
    public static boolean canTransition(
            OrderStatus current,
            OrderStatus next,
            DeliveryType deliveryType,
            boolean paid
    ) {
        return canTransition(current, next, deliveryType, paid, PaymentMethod.QR_TRANSFER);
    }

    public static boolean canTransition(
            OrderStatus current,
            OrderStatus next,
            DeliveryType deliveryType,
            boolean paid,
            PaymentMethod paymentMethod
    ) {
        if (current == null || next == null || deliveryType == null) {
            return false;
        }
        if (current == OrderStatus.CANCELLED || current == OrderStatus.COMPLETED) {
            return false;
        }
        if (next == OrderStatus.CANCELLED) {
            if (current != OrderStatus.PENDING && current != OrderStatus.PROCESSING) {
                return false;
            }
            return !(paid && paymentMethod == PaymentMethod.QR_TRANSFER);
        }
        if (!paid) {
            return false;
        }
        if (deliveryType == DeliveryType.SHIP) {
            return ((current == OrderStatus.PENDING || current == OrderStatus.PROCESSING) && next == OrderStatus.SHIPPING)
                    || (current == OrderStatus.SHIPPING && next == OrderStatus.COMPLETED);
        }
        return ((current == OrderStatus.PENDING || current == OrderStatus.PROCESSING) && next == OrderStatus.READY_FOR_PICKUP)
                || (current == OrderStatus.READY_FOR_PICKUP && next == OrderStatus.COMPLETED);
    }
}
