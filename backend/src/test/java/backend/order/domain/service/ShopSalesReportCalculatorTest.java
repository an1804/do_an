package backend.order.domain.service;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderLine;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;
import backend.order.domain.model.SalesChannel;
import backend.order.domain.model.ShopOrder;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class ShopSalesReportCalculatorTest {

    @Test
    void summarizesCashQrPosAndOnlineForBranch() {
        ShopOrder posCash = order("TechStore Cầu Giấy", "Cầu Giấy", PaymentMethod.STORE_CASH, SalesChannel.POS, "a@x.com", 100_000,
                line("iPhone 16 Pro Max", "256GB", "Titan", 1, 100_000));
        ShopOrder posQr = order("TechStore Cầu Giấy", "Cầu Giấy", PaymentMethod.QR_TRANSFER, SalesChannel.POS, "a@x.com", 200_000,
                line("iPhone 16 Pro Max", "256GB", "Titan", 2, 200_000));
        ShopOrder online = order("Siêu thị Cầu Giấy, Hà Nội", "Cầu Giấy", PaymentMethod.QR_TRANSFER, SalesChannel.ONLINE, null, 300_000,
                line("Samsung Galaxy S24 Ultra", "512GB", "Đen", 1, 300_000));
        // O2O: online store pickup attributed to staff — must stay online channel
        ShopOrder o2oPickup = order("TechStore Cầu Giấy", "Cầu Giấy", PaymentMethod.QR_TRANSFER, SalesChannel.ONLINE, "a@x.com", 150_000,
                line("Ốp lưng iPhone", "Standard", "Đen", 1, 150_000));
        ShopOrder otherBranch = order("TechStore Đống Đa", "Đống Đa", PaymentMethod.STORE_CASH, SalesChannel.POS, "a@x.com", 999_000,
                line("Other", "1TB", "Xám", 9, 999_000));

        var result = ShopSalesReportCalculator.summarize(
                List.of(posCash, posQr, online, o2oPickup, otherBranch),
                "Cầu Giấy"
        );

        assertEquals(4, result.orderCount());
        assertEquals(750_000, result.grossTotal());
        assertEquals(100_000, result.cashTotal());
        assertEquals(650_000, result.qrTotal());
        assertEquals(300_000, result.posTotal());
        assertEquals(450_000, result.onlineTotal());
        assertEquals(3, result.topSellers().size());
        assertEquals(1, result.topSellers().get(0).rank());
        assertEquals("iPhone 16 Pro Max Titan 256GB", result.topSellers().get(0).label());
        assertEquals(3, result.topSellers().get(0).quantity());
        assertEquals(300_000, result.topSellers().get(0).revenue());
    }

    private static OrderLine line(String name, String storage, String colorName, int qty, long lineTotal) {
        return new OrderLine(1L, 1L, "slug", name, "img", storage, "", colorName, qty, lineTotal / qty, lineTotal);
    }

    private static ShopOrder order(
            String address,
            String district,
            PaymentMethod payment,
            SalesChannel channel,
            String soldBy,
            long total,
            OrderLine item
    ) {
        return new ShopOrder(
                1L,
                "TS1",
                OrderStatus.COMPLETED,
                DeliveryType.STORE,
                payment,
                channel,
                "anh",
                "Khách",
                "0900000000",
                "Hà Nội",
                district,
                address,
                null,
                total,
                0,
                0,
                total,
                Instant.parse("2026-11-04T10:00:00Z"),
                Instant.parse("2026-11-04T10:00:00Z"),
                Instant.parse("2026-11-04T10:00:00Z"),
                soldBy,
                false,
                List.of(item)
        );
    }
}
