package backend.order.domain.service;

import backend.order.domain.model.OrderLine;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;
import backend.order.domain.model.ShopOrder;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Aggregates completed shop orders for branch day/month sales reports.
 * Personal POS KPI is separate; this is shop-level revenue.
 */
public final class ShopSalesReportCalculator {

    private static final int TOP_SELLERS_LIMIT = 20;

    private ShopSalesReportCalculator() {
    }

    public static Result summarize(List<ShopOrder> orders, String branchFilter) {
        String branch = branchFilter == null ? "" : branchFilter.trim().toLowerCase(Locale.ROOT);
        long orderCount = 0;
        long itemUnits = 0;
        long grossTotal = 0;
        long cashTotal = 0;
        long qrTotal = 0;
        long posTotal = 0;
        long onlineTotal = 0;
        Map<String, MutableTopSeller> topMap = new HashMap<>();

        for (ShopOrder order : orders) {
            if (order == null || order.status() != OrderStatus.COMPLETED) {
                continue;
            }
            if (!branch.isBlank() && !matchesBranch(order, branch)) {
                continue;
            }
            orderCount++;
            grossTotal += order.total();
            itemUnits += order.items() == null
                    ? 0
                    : order.items().stream().mapToLong(OrderLine::quantity).sum();

            if (order.paymentMethod() == PaymentMethod.STORE_CASH) {
                cashTotal += order.total();
            } else if (order.paymentMethod() == PaymentMethod.QR_TRANSFER) {
                qrTotal += order.total();
            }

            // Channel is set at order creation — do NOT use soldByEmail (O2O pickup also sets it).
            if (order.isPos()) {
                posTotal += order.total();
            } else {
                onlineTotal += order.total();
            }

            if (order.items() != null) {
                for (OrderLine line : order.items()) {
                    if (line == null || line.quantity() < 1) {
                        continue;
                    }
                    String label = variantLabel(line);
                    String key = label.toLowerCase(Locale.ROOT);
                    MutableTopSeller row = topMap.computeIfAbsent(key, ignored -> new MutableTopSeller(label));
                    row.quantity += line.quantity();
                    row.revenue += line.lineTotal();
                }
            }
        }

        List<MutableTopSeller> ranked = topMap.values().stream()
                .sorted(Comparator
                        .comparingLong((MutableTopSeller row) -> row.quantity).reversed()
                        .thenComparing(Comparator.comparingLong((MutableTopSeller row) -> row.revenue).reversed())
                        .thenComparing(row -> row.label))
                .limit(TOP_SELLERS_LIMIT)
                .toList();
        List<TopSeller> topSellers = new ArrayList<>(ranked.size());
        for (int i = 0; i < ranked.size(); i++) {
            MutableTopSeller row = ranked.get(i);
            topSellers.add(new TopSeller(i + 1, row.label, row.quantity, row.revenue));
        }

        return new Result(orderCount, itemUnits, grossTotal, cashTotal, qrTotal, posTotal, onlineTotal, List.copyOf(topSellers));
    }

    static String variantLabel(OrderLine line) {
        String name = nullToEmpty(line.productName()).trim();
        if (name.isBlank()) {
            name = nullToEmpty(line.productSlug()).trim();
        }
        if (name.isBlank()) {
            name = "San pham #" + (line.productId() == null ? "?" : line.productId());
        }
        String storage = nullToEmpty(line.storage()).trim();
        String color = nullToEmpty(line.colorName()).trim();
        if (color.isBlank()) {
            color = nullToEmpty(line.color()).trim();
        }
        StringBuilder label = new StringBuilder(name);
        if (!color.isBlank()) {
            label.append(' ').append(color);
        }
        if (!storage.isBlank()) {
            label.append(' ').append(storage);
        }
        return label.toString().replaceAll("\\s+", " ").trim();
    }

    private static boolean matchesBranch(ShopOrder order, String branchLower) {
        String haystack = String.join(" ",
                nullToEmpty(order.address()),
                nullToEmpty(order.district()),
                nullToEmpty(order.city())
        ).toLowerCase(Locale.ROOT);
        return haystack.contains(branchLower);
    }

    private static String nullToEmpty(String value) {
        return value == null ? "" : value;
    }

    private static final class MutableTopSeller {
        private final String label;
        private long quantity;
        private long revenue;

        private MutableTopSeller(String label) {
            this.label = label;
        }
    }

    public record TopSeller(int rank, String label, long quantity, long revenue) {
    }

    public record Result(
            long orderCount,
            long itemUnits,
            long grossTotal,
            long cashTotal,
            long qrTotal,
            long posTotal,
            long onlineTotal,
            List<TopSeller> topSellers
    ) {
    }
}
