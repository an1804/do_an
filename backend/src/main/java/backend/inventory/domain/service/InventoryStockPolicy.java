package backend.inventory.domain.service;

/**
 * Stock quantity rules for seller inventory.
 */
public final class InventoryStockPolicy {

    public static final int LOW_STOCK_THRESHOLD = 5;

    private InventoryStockPolicy() {
    }

    public static boolean isValidStock(int stock) {
        return stock >= 0;
    }

    public static boolean isLowStock(int stock) {
        return stock > 0 && stock <= LOW_STOCK_THRESHOLD;
    }
}
