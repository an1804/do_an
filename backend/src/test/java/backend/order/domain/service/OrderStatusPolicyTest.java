package backend.order.domain.service;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class OrderStatusPolicyTest {

    @Test
    void shipFlowAllowsProcessingToShippingToCompleted() {
        assertTrue(OrderStatusPolicy.canTransition(OrderStatus.PROCESSING, OrderStatus.SHIPPING, DeliveryType.SHIP));
        assertTrue(OrderStatusPolicy.canTransition(OrderStatus.SHIPPING, OrderStatus.COMPLETED, DeliveryType.SHIP));
        assertFalse(OrderStatusPolicy.canTransition(OrderStatus.PROCESSING, OrderStatus.READY_FOR_PICKUP, DeliveryType.SHIP));
    }

    @Test
    void storeFlowAllowsProcessingToReadyForPickupToCompleted() {
        assertTrue(OrderStatusPolicy.canTransition(OrderStatus.PROCESSING, OrderStatus.READY_FOR_PICKUP, DeliveryType.STORE));
        assertTrue(OrderStatusPolicy.canTransition(OrderStatus.READY_FOR_PICKUP, OrderStatus.COMPLETED, DeliveryType.STORE));
        assertFalse(OrderStatusPolicy.canTransition(OrderStatus.PROCESSING, OrderStatus.SHIPPING, DeliveryType.STORE));
    }

    @Test
    void cancelOnlyFromPendingOrProcessing() {
        assertTrue(OrderStatusPolicy.canTransition(OrderStatus.PENDING, OrderStatus.CANCELLED, DeliveryType.SHIP));
        assertTrue(OrderStatusPolicy.canTransition(OrderStatus.PROCESSING, OrderStatus.CANCELLED, DeliveryType.STORE));
        assertFalse(OrderStatusPolicy.canTransition(OrderStatus.SHIPPING, OrderStatus.CANCELLED, DeliveryType.SHIP));
        assertFalse(OrderStatusPolicy.canTransition(OrderStatus.COMPLETED, OrderStatus.CANCELLED, DeliveryType.STORE));
    }

    @Test
    void unpaidOrderCannotAdvancePastCancel() {
        assertFalse(OrderStatusPolicy.canTransition(
                OrderStatus.PENDING, OrderStatus.SHIPPING, DeliveryType.SHIP, false));
        assertFalse(OrderStatusPolicy.canTransition(
                OrderStatus.PENDING, OrderStatus.READY_FOR_PICKUP, DeliveryType.STORE, false));
        assertTrue(OrderStatusPolicy.canTransition(
                OrderStatus.PENDING, OrderStatus.CANCELLED, DeliveryType.SHIP, false));
        assertTrue(OrderStatusPolicy.canTransition(
                OrderStatus.PENDING, OrderStatus.SHIPPING, DeliveryType.SHIP, true));
    }

    @Test
    void paidQrOrderCannotBeCancelled() {
        assertFalse(OrderStatusPolicy.canTransition(
                OrderStatus.PROCESSING,
                OrderStatus.CANCELLED,
                DeliveryType.SHIP,
                true,
                backend.order.domain.model.PaymentMethod.QR_TRANSFER
        ));
        assertTrue(OrderStatusPolicy.canTransition(
                OrderStatus.PROCESSING,
                OrderStatus.CANCELLED,
                DeliveryType.STORE,
                true,
                backend.order.domain.model.PaymentMethod.STORE_CASH
        ));
        assertTrue(OrderStatusPolicy.canTransition(
                OrderStatus.PENDING,
                OrderStatus.CANCELLED,
                DeliveryType.SHIP,
                false,
                backend.order.domain.model.PaymentMethod.QR_TRANSFER
        ));
    }
}
