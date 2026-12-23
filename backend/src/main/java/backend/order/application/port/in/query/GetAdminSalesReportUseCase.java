package backend.order.application.port.in.query;

import backend.order.application.model.ShopSalesReport;

public interface GetAdminSalesReportUseCase {
    ShopSalesReport getReport(String period, String date, String branch);
}
