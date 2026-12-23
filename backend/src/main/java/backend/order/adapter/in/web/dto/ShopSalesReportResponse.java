package backend.order.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class ShopSalesReportResponse {
    private String period;
    private String from;
    private String to;
    private String branch;
    private long orderCount;
    private long itemUnits;
    private long grossTotal;
    private long cashTotal;
    private long qrTotal;
    private long posTotal;
    private long onlineTotal;
    private List<TopSellerResponse> topSellers;

    @Getter
    @Builder
    public static class TopSellerResponse {
        private int rank;
        private String label;
        private long quantity;
        private long revenue;
    }
}
