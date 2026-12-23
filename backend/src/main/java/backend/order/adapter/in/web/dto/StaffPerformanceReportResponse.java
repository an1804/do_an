package backend.order.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class StaffPerformanceReportResponse {
    private String period;
    private String from;
    private String to;
    private List<StaffLineResponse> staff;

    @Getter
    @Builder
    public static class StaffLineResponse {
        private int rank;
        private String email;
        private String fullName;
        private String employeeCode;
        private String staffRole;
        private String storeName;
        private boolean enabled;
        private long orderCount;
        private long itemUnits;
        private long revenue;
        private long morningOrders;
        private long morningRevenue;
        private long afternoonOrders;
        private long afternoonRevenue;
        private long eveningOrders;
        private long eveningRevenue;
    }
}
