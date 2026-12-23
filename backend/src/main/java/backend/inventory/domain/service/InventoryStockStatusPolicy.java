package backend.inventory.domain.service;

public final class InventoryStockStatusPolicy {

    public static final String ALL = "ALL";
    public static final String IN_STOCK = "IN_STOCK";
    public static final String LOW = "LOW";
    public static final String OUT = "OUT";

    private InventoryStockStatusPolicy() {
    }

    public static String statusOf(int stock) {
        if (stock <= 0) {
            return OUT;
        }
        if (stock <= InventoryStockPolicy.LOW_STOCK_THRESHOLD) {
            return LOW;
        }
        return IN_STOCK;
    }

    public static boolean matches(String filter, int stock) {
        if (filter == null || filter.isBlank() || ALL.equalsIgnoreCase(filter)) {
            return true;
        }
        return statusOf(stock).equalsIgnoreCase(filter.trim());
    }
}
