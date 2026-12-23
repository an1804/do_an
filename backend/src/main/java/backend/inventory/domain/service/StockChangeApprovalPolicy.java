package backend.inventory.domain.service;

/**
 * Apply a pending seller stock request against the live quantity.
 * Sales during the wait keep their effect: new stock = current + original delta.
 */
public final class StockChangeApprovalPolicy {

    private StockChangeApprovalPolicy() {
    }

    public static int quantityDelta(int stockBefore, int requestedStock) {
        return requestedStock - stockBefore;
    }

    public static int appliedStock(int currentStock, int stockBefore, int requestedStock) {
        return currentStock + quantityDelta(stockBefore, requestedStock);
    }
}
