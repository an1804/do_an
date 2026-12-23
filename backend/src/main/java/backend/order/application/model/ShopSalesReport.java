package backend.order.application.model;

import java.util.List;

public record ShopSalesReport(
        String period,
        String from,
        String to,
        String branch,
        long orderCount,
        long itemUnits,
        long grossTotal,
        long cashTotal,
        long qrTotal,
        long posTotal,
        long onlineTotal,
        List<TopSellerLine> topSellers
) {
    public record TopSellerLine(
            int rank,
            String label,
            long quantity,
            long revenue
    ) {
    }
}
