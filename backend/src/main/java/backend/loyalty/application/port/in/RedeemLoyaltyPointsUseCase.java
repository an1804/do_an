package backend.loyalty.application.port.in;

public interface RedeemLoyaltyPointsUseCase {
    /**
     * Quote discount without debiting points (for unpaid QR checkout).
     *
     * @return discount amount in VND
     */
    long quoteRedeemByPhone(String phone, boolean usePoints, long payableAfterVoucher);

    /**
     * Immediately debit points and return discount (cash / already-paid flows).
     *
     * @return discount amount in VND actually applied
     */
    long redeemByPhone(String phone, boolean usePoints, long payableAfterVoucher);

    /** Debit points corresponding to a previously quoted {@code discountVnd}. */
    void commitRedeemDiscount(String phone, long discountVnd);

    /** Credit points back when an order that already debited is cancelled. */
    void refundRedeemDiscount(String phone, long discountVnd);
}
