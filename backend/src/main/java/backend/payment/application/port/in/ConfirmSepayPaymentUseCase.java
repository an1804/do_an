package backend.payment.application.port.in;

import backend.order.domain.model.ShopOrder;

public interface ConfirmSepayPaymentUseCase {
    /**
     * Confirm QR payment from SePay IPN. Idempotent when already paid.
     *
     * @param orderCodeResolved order code (from body or extracted from content)
     * @param amountVnd         amount in VND; must equal the order total
     * @param transferContent   raw description used to extract code when orderCode blank
     */
    ShopOrder confirm(String orderCodeResolved, Long amountVnd, String transferContent);
}
