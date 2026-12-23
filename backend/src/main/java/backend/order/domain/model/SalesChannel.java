package backend.order.domain.model;

/**
 * How the order was created — independent of delivery type and soldByEmail.
 * Online store-pickup (O2O) stays {@code ONLINE} even when staff is attributed on complete.
 */
public enum SalesChannel {
    ONLINE,
    POS
}
