package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.ShopSalesReportResponse;
import backend.order.application.model.ShopSalesReport;
import backend.order.application.port.in.query.GetShopSalesReportUseCase;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/seller/reports")
public class SellerReportController {

    private final GetShopSalesReportUseCase getShopSalesReportUseCase;

    public SellerReportController(GetShopSalesReportUseCase getShopSalesReportUseCase) {
        this.getShopSalesReportUseCase = getShopSalesReportUseCase;
    }

    @GetMapping("/sales")
    public ShopSalesReportResponse sales(
            Authentication authentication,
            @RequestParam(required = false, defaultValue = "day") String period,
            @RequestParam(required = false) String date,
            @RequestParam(required = false) String branch
    ) {
        ShopSalesReport report = getShopSalesReportUseCase.getReport(
                authentication.getName(),
                period,
                date,
                branch
        );
        return ShopSalesReportResponse.builder()
                .period(report.period())
                .from(report.from())
                .to(report.to())
                .branch(report.branch())
                .orderCount(report.orderCount())
                .itemUnits(report.itemUnits())
                .grossTotal(report.grossTotal())
                .cashTotal(report.cashTotal())
                .qrTotal(report.qrTotal())
                .posTotal(report.posTotal())
                .onlineTotal(report.onlineTotal())
                .topSellers(report.topSellers() == null
                        ? java.util.List.of()
                        : report.topSellers().stream()
                        .map(row -> ShopSalesReportResponse.TopSellerResponse.builder()
                                .rank(row.rank())
                                .label(row.label())
                                .quantity(row.quantity())
                                .revenue(row.revenue())
                                .build())
                        .toList())
                .build();
    }
}
