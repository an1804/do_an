package backend.inventory.domain.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class InventoryStockPolicyTest {

    @Test
    void stockValidationAndLowStock() {
        assertTrue(InventoryStockPolicy.isValidStock(0));
        assertFalse(InventoryStockPolicy.isValidStock(-1));
        assertFalse(InventoryStockPolicy.isLowStock(0));
        assertTrue(InventoryStockPolicy.isLowStock(1));
        assertTrue(InventoryStockPolicy.isLowStock(5));
        assertFalse(InventoryStockPolicy.isLowStock(6));
        assertEquals("OUT", InventoryStockStatusPolicy.statusOf(0));
        assertEquals("LOW", InventoryStockStatusPolicy.statusOf(3));
        assertEquals("IN_STOCK", InventoryStockStatusPolicy.statusOf(6));
    }
}
