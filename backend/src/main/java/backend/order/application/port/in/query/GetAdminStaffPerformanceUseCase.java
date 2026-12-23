package backend.order.application.port.in.query;

import backend.order.application.model.StaffPerformanceReport;

public interface GetAdminStaffPerformanceUseCase {
    StaffPerformanceReport getStaffPerformance(String period, String date);
}
