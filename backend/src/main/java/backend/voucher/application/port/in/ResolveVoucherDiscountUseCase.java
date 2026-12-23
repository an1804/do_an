package backend.voucher.application.port.in;

public interface ResolveVoucherDiscountUseCase {
    /**
     * @return discount amount in VND; 0 if code blank
     * @throws backend.shared.exception.CatalogException when code invalid / inactive / not eligible
     */
    long resolveDiscount(String voucherCode, long subtotal, String customerPhone);

    /** Restores one use after the consuming order is cancelled. */
    void releaseConsumed(String voucherCode);
}
