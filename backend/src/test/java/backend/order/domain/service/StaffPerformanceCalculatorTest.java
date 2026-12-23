package backend.order.domain.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class StaffPerformanceCalculatorTest {

    @Test
    void shiftOfMapsBusinessHours() {
        assertEquals(StaffPerformanceCalculator.ShiftBucket.MORNING, StaffPerformanceCalculator.shiftOf(6));
        assertEquals(StaffPerformanceCalculator.ShiftBucket.MORNING, StaffPerformanceCalculator.shiftOf(11));
        assertEquals(StaffPerformanceCalculator.ShiftBucket.AFTERNOON, StaffPerformanceCalculator.shiftOf(12));
        assertEquals(StaffPerformanceCalculator.ShiftBucket.AFTERNOON, StaffPerformanceCalculator.shiftOf(17));
        assertEquals(StaffPerformanceCalculator.ShiftBucket.EVENING, StaffPerformanceCalculator.shiftOf(18));
        assertEquals(StaffPerformanceCalculator.ShiftBucket.EVENING, StaffPerformanceCalculator.shiftOf(2));
    }
}
