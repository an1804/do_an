package backend.order.application.port.in;

import backend.order.domain.model.ShopOrder;

public interface ExpireUnpaidQrOrdersUseCase {
    int expireUnpaidQrOrders();

    /**
     * Rechecks SePay, then cancels only if the QR order is still unpaid after expiry.
     */
    ShopOrder settleUnpaidQr(ShopOrder order);
}
