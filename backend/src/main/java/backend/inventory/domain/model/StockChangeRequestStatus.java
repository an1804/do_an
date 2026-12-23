package backend.inventory.domain.model;

public enum StockChangeRequestStatus {
    PENDING,
    APPROVED,
    REJECTED,
    CANCELLED;

    public boolean isPending() {
        return this == PENDING;
    }
}
