package backend.order.domain.service;

import backend.order.domain.model.OrderLine;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.ShopOrder;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Aggregates completed orders attributed to staff via {@code soldByEmail}.
 * Includes POS checkout and O2O store-pickup orders attributed when staff completes them.
 * Shifts (Asia/Ho_Chi_Minh): morning 06–12, afternoon 12–18, evening otherwise.
 */
public final class StaffPerformanceCalculator {

    public static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private StaffPerformanceCalculator() {
    }

    public static List<StaffRow> summarize(List<ShopOrder> orders) {
        Map<String, MutableStaff> map = new HashMap<>();
        for (ShopOrder order : orders) {
            if (order == null || order.status() != OrderStatus.COMPLETED) {
                continue;
            }
            String email = order.soldByEmail() == null ? "" : order.soldByEmail().trim().toLowerCase(Locale.ROOT);
            if (email.isBlank()) {
                continue;
            }
            MutableStaff row = map.computeIfAbsent(email, MutableStaff::new);
            long units = order.items() == null
                    ? 0
                    : order.items().stream().mapToLong(OrderLine::quantity).sum();
            row.orderCount++;
            row.itemUnits += units;
            row.revenue += order.total();

            ShiftBucket shift = shiftOf(order.createdAt() == null
                    ? null
                    : LocalDateTime.ofInstant(order.createdAt(), BUSINESS_ZONE).getHour());
            switch (shift) {
                case MORNING -> {
                    row.morningOrders++;
                    row.morningRevenue += order.total();
                }
                case AFTERNOON -> {
                    row.afternoonOrders++;
                    row.afternoonRevenue += order.total();
                }
                case EVENING -> {
                    row.eveningOrders++;
                    row.eveningRevenue += order.total();
                }
            }
        }

        List<MutableStaff> ranked = map.values().stream()
                .sorted(Comparator
                        .comparingLong((MutableStaff r) -> r.revenue).reversed()
                        .thenComparingLong(r -> r.orderCount).reversed()
                        .thenComparing(r -> r.email))
                .toList();

        List<StaffRow> result = new ArrayList<>(ranked.size());
        for (int i = 0; i < ranked.size(); i++) {
            MutableStaff row = ranked.get(i);
            result.add(new StaffRow(
                    i + 1,
                    row.email,
                    row.orderCount,
                    row.itemUnits,
                    row.revenue,
                    row.morningOrders,
                    row.morningRevenue,
                    row.afternoonOrders,
                    row.afternoonRevenue,
                    row.eveningOrders,
                    row.eveningRevenue
            ));
        }
        return List.copyOf(result);
    }

    static ShiftBucket shiftOf(Integer hour) {
        if (hour == null) {
            return ShiftBucket.EVENING;
        }
        if (hour >= 6 && hour < 12) {
            return ShiftBucket.MORNING;
        }
        if (hour >= 12 && hour < 18) {
            return ShiftBucket.AFTERNOON;
        }
        return ShiftBucket.EVENING;
    }

    enum ShiftBucket {
        MORNING, AFTERNOON, EVENING
    }

    private static final class MutableStaff {
        private final String email;
        private long orderCount;
        private long itemUnits;
        private long revenue;
        private long morningOrders;
        private long morningRevenue;
        private long afternoonOrders;
        private long afternoonRevenue;
        private long eveningOrders;
        private long eveningRevenue;

        private MutableStaff(String email) {
            this.email = email;
        }
    }

    public record StaffRow(
            int rank,
            String email,
            long orderCount,
            long itemUnits,
            long revenue,
            long morningOrders,
            long morningRevenue,
            long afternoonOrders,
            long afternoonRevenue,
            long eveningOrders,
            long eveningRevenue
    ) {
    }
}
