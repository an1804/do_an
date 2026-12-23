package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.ShopSalesReportResponse;
import backend.order.application.model.ShopSalesReport;
import backend.order.application.port.in.query.GetAdminSalesReportUseCase;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/admin")
public class AdminAnalyticsController {

    private final GetAdminSalesReportUseCase getAdminSalesReportUseCase;

    public AdminAnalyticsController(GetAdminSalesReportUseCase getAdminSalesReportUseCase) {
        this.getAdminSalesReportUseCase = getAdminSalesReportUseCase;
    }

    @GetMapping("/analytics/dashboard")
    public ShopSalesReportResponse dashboard(
            @RequestParam(required = false, defaultValue = "day") String period,
            @RequestParam(required = false) String date,
            @RequestParam(required = false) String branch
    ) {
        return toResponse(getAdminSalesReportUseCase.getReport(period, date, branch));
    }

    @GetMapping("/reports/sales")
    public ShopSalesReportResponse sales(
            @RequestParam(required = false, defaultValue = "day") String period,
            @RequestParam(required = false) String date,
            @RequestParam(required = false) String branch
    ) {
        return toResponse(getAdminSalesReportUseCase.getReport(period, date, branch));
    }

    @GetMapping(value = "/reports/sales.csv", produces = "text/csv")
    public ResponseEntity<byte[]> salesCsv(
            @RequestParam(required = false, defaultValue = "day") String period,
            @RequestParam(required = false) String date,
            @RequestParam(required = false) String branch
    ) {
        ShopSalesReport report = getAdminSalesReportUseCase.getReport(period, date, branch);
        StringBuilder csv = new StringBuilder();
        csv.append("metric,value\n");
        csv.append("period,").append(report.period()).append('\n');
        csv.append("from,").append(report.from()).append('\n');
        csv.append("to,").append(report.to()).append('\n');
        csv.append("branch,").append(report.branch()).append('\n');
        csv.append("orderCount,").append(report.orderCount()).append('\n');
        csv.append("itemUnits,").append(report.itemUnits()).append('\n');
        csv.append("grossTotal,").append(report.grossTotal()).append('\n');
        csv.append("cashTotal,").append(report.cashTotal()).append('\n');
        csv.append("qrTotal,").append(report.qrTotal()).append('\n');
        csv.append("posTotal,").append(report.posTotal()).append('\n');
        csv.append("onlineTotal,").append(report.onlineTotal()).append('\n');
        csv.append("\nrank,label,quantity,revenue\n");
        if (report.topSellers() != null) {
            for (var row : report.topSellers()) {
                csv.append(row.rank()).append(',')
                        .append(escapeCsv(row.label())).append(',')
                        .append(row.quantity()).append(',')
                        .append(row.revenue()).append('\n');
            }
        }
        byte[] body = csv.toString().getBytes(StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=admin-sales-report.csv")
                .contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
                .body(body);
    }

    private static ShopSalesReportResponse toResponse(ShopSalesReport report) {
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

    private static String escapeCsv(String value) {
        if (value == null) {
            return "";
        }
        String escaped = value.replace("\"", "\"\"");
        if (escaped.contains(",") || escaped.contains("\"") || escaped.contains("\n")) {
            return "\"" + escaped + "\"";
        }
        return escaped;
    }
}
