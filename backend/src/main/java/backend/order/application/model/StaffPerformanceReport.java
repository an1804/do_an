package backend.order.application.model;

import java.util.List;

public record StaffPerformanceReport(
        String period,
        String from,
        String to,
        List<StaffLine> staff
) {
    public record StaffLine(
            int rank,
            String email,
            String fullName,
            String employeeCode,
            String staffRole,
            String storeName,
            boolean enabled,
            long orderCount,
            long itemUnits,
            long revenue,
            long morningOrders,
            long morningRevenue,
            long afternoonOrders,
            long afternoonRevenue,
            long eveningOrders,
            long eveningRevenue
    ) {
    }
}
