package backend.order.domain.service;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.PaymentMethod;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class OrderPaymentPolicyTest {

    @Test
    void shipOnlyAllowsQrTransfer() {
        assertTrue(OrderPaymentPolicy.isAllowedForDelivery(PaymentMethod.QR_TRANSFER, DeliveryType.SHIP));
        assertFalse(OrderPaymentPolicy.isAllowedForDelivery(PaymentMethod.STORE_CASH, DeliveryType.SHIP));
    }

    @Test
    void storeAllowsQrOrCash() {
        assertTrue(OrderPaymentPolicy.isAllowedForDelivery(PaymentMethod.QR_TRANSFER, DeliveryType.STORE));
        assertTrue(OrderPaymentPolicy.isAllowedForDelivery(PaymentMethod.STORE_CASH, DeliveryType.STORE));
    }

    @Test
    void posAllowsQrOrCash() {
        assertTrue(OrderPaymentPolicy.isAllowedForPos(PaymentMethod.QR_TRANSFER));
        assertTrue(OrderPaymentPolicy.isAllowedForPos(PaymentMethod.STORE_CASH));
    }
}
