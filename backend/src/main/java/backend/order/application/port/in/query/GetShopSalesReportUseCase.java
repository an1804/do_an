package backend.order.application.port.in.query;

import backend.order.application.model.ShopSalesReport;

public interface GetShopSalesReportUseCase {
    /**
     * @param period {@code day} or {@code month}
     * @param date   anchor date {@code yyyy-MM-dd} (Vietnam local); null = today
     * @param branch optional branch keyword, e.g. {@code Cầu Giấy}
     */
    ShopSalesReport getReport(String sellerEmail, String period, String date, String branch);
}
