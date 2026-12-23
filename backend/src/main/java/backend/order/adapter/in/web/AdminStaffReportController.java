package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.StaffPerformanceReportResponse;
import backend.order.application.model.StaffPerformanceReport;
import backend.order.application.port.in.query.GetAdminStaffPerformanceUseCase;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/reports")
public class AdminStaffReportController {

    private final GetAdminStaffPerformanceUseCase getAdminStaffPerformanceUseCase;

    public AdminStaffReportController(GetAdminStaffPerformanceUseCase getAdminStaffPerformanceUseCase) {
        this.getAdminStaffPerformanceUseCase = getAdminStaffPerformanceUseCase;
    }

    @GetMapping("/staff")
    public StaffPerformanceReportResponse staff(
            @RequestParam(required = false, defaultValue = "day") String period,
            @RequestParam(required = false) String date
    ) {
        StaffPerformanceReport report = getAdminStaffPerformanceUseCase.getStaffPerformance(period, date);
        return StaffPerformanceReportResponse.builder()
                .period(report.period())
                .from(report.from())
                .to(report.to())
                .staff(report.staff() == null
                        ? java.util.List.of()
                        : report.staff().stream()
                        .map(row -> StaffPerformanceReportResponse.StaffLineResponse.builder()
                                .rank(row.rank())
                                .email(row.email())
                                .fullName(row.fullName())
                                .employeeCode(row.employeeCode())
                                .staffRole(row.staffRole())
                                .storeName(row.storeName())
                                .enabled(row.enabled())
                                .orderCount(row.orderCount())
                                .itemUnits(row.itemUnits())
                                .revenue(row.revenue())
                                .morningOrders(row.morningOrders())
                                .morningRevenue(row.morningRevenue())
                                .afternoonOrders(row.afternoonOrders())
                                .afternoonRevenue(row.afternoonRevenue())
                                .eveningOrders(row.eveningOrders())
                                .eveningRevenue(row.eveningRevenue())
                                .build())
                        .toList())
                .build();
    }
}
