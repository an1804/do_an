package backend.order.domain.service;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.PaymentMethod;

/**
 * Payment method rules for online checkout and POS.
 */
public final class OrderPaymentPolicy {

    private OrderPaymentPolicy() {
    }

    public static boolean isAllowedForDelivery(PaymentMethod method, DeliveryType deliveryType) {
        if (method == null || deliveryType == null) {
            return false;
        }
        if (deliveryType == DeliveryType.SHIP) {
            return method == PaymentMethod.QR_TRANSFER;
        }
        return method == PaymentMethod.QR_TRANSFER || method == PaymentMethod.STORE_CASH;
    }

    public static boolean isAllowedForPos(PaymentMethod method) {
        return method == PaymentMethod.STORE_CASH || method == PaymentMethod.QR_TRANSFER;
    }
}
