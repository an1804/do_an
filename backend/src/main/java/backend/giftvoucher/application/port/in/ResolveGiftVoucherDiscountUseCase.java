package backend.giftvoucher.application.port.in;

public interface ResolveGiftVoucherDiscountUseCase {
    /**
     * @return discount VND; 0 if code blank
     * @throws backend.shared.exception.CatalogException when gift code invalid / ineligible
     */
    long resolveAndConsume(String code, String customerPhone, long eligibleCategorySubtotal, String orderCode);

    /**
     * Peek redeem category for a gift code without consuming. Empty if not a gift voucher.
     */
    String peekRedeemCategory(String code);

    /** Re-opens a gift voucher consumed by the cancelled order. */
    void releaseConsumed(String code, String orderCode);
}
