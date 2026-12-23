package backend.inventory.domain.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class StockChangeApprovalPolicyTest {

    @Test
    void approveKeepsSalesThatHappenedWhileWaiting() {
        assertEquals(10, StockChangeApprovalPolicy.quantityDelta(10, 20));
        assertEquals(18, StockChangeApprovalPolicy.appliedStock(8, 10, 20));
        assertEquals(3, StockChangeApprovalPolicy.appliedStock(5, 10, 8));
    }
}
