package backend.order.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import backend.order.application.port.in.CreateOrderUseCase;
import backend.order.application.port.in.CreatePosSaleUseCase;
import backend.order.application.port.in.GetOrderByCodeUseCase;
import backend.order.application.port.in.ListSellerOrdersUseCase;
import backend.order.application.port.in.UpdateSellerOrderStatusUseCase;
import backend.order.application.port.in.command.CreateOrderCommand;
import backend.order.application.port.in.command.CreateOrderItemCommand;
import backend.order.application.port.in.command.CreatePosSaleCommand;
import backend.order.application.port.in.command.CreatePosSaleItemCommand;
import backend.order.application.port.out.OrderPort;
import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderLine;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;
import backend.order.domain.model.ShopOrder;
import backend.shared.exception.OrderException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.ThreadLocalRandom;

@Service
@Transactional(readOnly = true)
public class OrderUseCaseService implements
        CreateOrderUseCase,
        CreatePosSaleUseCase,
        GetOrderByCodeUseCase,
        ListSellerOrdersUseCase,
        UpdateSellerOrderStatusUseCase {

    private static final String DEFAULT_POS_STORE = "TechStore Cầu Giấy";
    private static final String DEFAULT_POS_CITY = "Hà Nội";
    private static final String DEFAULT_POS_DISTRICT = "Cầu Giấy";
    private static final String DEFAULT_POS_PHONE = "0900000000";
    private static final String DEFAULT_POS_CUSTOMER = "Khách lẻ";

    private static final long MEMBER_POINTS = 50_000L;
    private static final Set<String> VOUCHERS = Set.of("TECH100K", "TECH50K", "TECH10");

    private final OrderPort orderPort;
    private final CatalogPort catalogPort;
    private final InventoryPort inventoryPort;
    private final AuthAccountPort authAccountPort;

    public OrderUseCaseService(
            OrderPort orderPort,
            CatalogPort catalogPort,
            InventoryPort inventoryPort,
            AuthAccountPort authAccountPort
    ) {
        this.orderPort = orderPort;
        this.catalogPort = catalogPort;
        this.inventoryPort = inventoryPort;
        this.authAccountPort = authAccountPort;
    }

    @Override
    @Transactional
    public ShopOrder create(CreateOrderCommand command) {
        DeliveryType deliveryType = parseDelivery(command.deliveryType());
        PaymentMethod paymentMethod = parsePayment(command.paymentMethod(), deliveryType);
        String title = normalizeTitle(command.customerTitle());
        String name = required(command.customerName(), "Ho ten khong duoc de trong");
        String phone = normalizePhone(command.customerPhone());
        String city = required(command.city(), "Tinh/thanh khong duoc de trong");
        String district = required(command.district(), "Quan/huyen khong duoc de trong");
        String address = required(command.address(), "Dia chi khong duoc de trong");

        if (command.items() == null || command.items().isEmpty()) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Gio hang trong");
        }

        List<OrderLine> lines = new ArrayList<>();
        long subtotal = 0;
        for (CreateOrderItemCommand item : command.items()) {
            if (item.quantity() < 1) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "So luong khong hop le");
            }
            if (item.unitPrice() < 1) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "Gia san pham khong hop le");
            }
            Long productId = parseProductId(item.productId());
            Product product = catalogPort.loadPublicProductById(productId)
                    .orElseThrow(() -> new OrderException(HttpStatus.BAD_REQUEST, "San pham khong ton tai hoac da ngung ban"));

            String storage = blankToEmpty(item.storage());
            String color = blankToEmpty(item.color());
            ProductVariant variant = inventoryPort.findOrCreateVariant(
                    productId,
                    storage,
                    color,
                    blankToEmpty(item.colorName()),
                    item.unitPrice(),
                    Math.max(20, item.quantity())
            );
            if (!inventoryPort.decrementStock(variant.id(), item.quantity())) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "Khong du ton kho cho san pham " + product.name());
            }

            long lineTotal = Math.multiplyExact(item.unitPrice(), item.quantity());
            subtotal = Math.addExact(subtotal, lineTotal);
            String colorName = blankToEmpty(item.colorName());
            if (colorName.isBlank()) {
                colorName = blankToEmpty(variant.colorName());
            }
            lines.add(new OrderLine(
                    null,
                    product.id(),
                    product.slug(),
                    product.name(),
                    product.image(),
                    storage,
                    color,
                    colorName,
                    item.quantity(),
                    item.unitPrice(),
                    lineTotal
            ));
        }

        long voucherDiscount = calcVoucherDiscount(command.voucherCode(), subtotal);
        long afterVoucher = Math.max(0, subtotal - voucherDiscount);
        long pointsDiscount = command.usePoints() ? Math.min(MEMBER_POINTS, afterVoucher) : 0;
        long total = Math.max(0, afterVoucher - pointsDiscount);

        ShopOrder order = new ShopOrder(
                null,
                nextCode(),
                OrderStatus.PROCESSING,
                deliveryType,
                paymentMethod,
                title,
                name,
                phone,
                city,
                district,
                address,
                blankToNull(command.voucherCode() == null ? null : command.voucherCode().trim().toUpperCase(Locale.ROOT)),
                subtotal,
                voucherDiscount,
                pointsDiscount,
                total,
                Instant.now(),
                List.copyOf(lines)
        );
        return orderPort.save(order);
    }

    @Override
    @Transactional
    public ShopOrder createPosSale(CreatePosSaleCommand command) {
        Long sellerId = requireMembership(command.sellerEmail()).sellerId();
        PaymentMethod paymentMethod = parsePosPayment(command.paymentMethod());
        if (command.items() == null || command.items().isEmpty()) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Gio hang trong");
        }

        List<OrderLine> lines = new ArrayList<>();
        long subtotal = 0;
        for (CreatePosSaleItemCommand item : command.items()) {
            if (item.variantId() == null) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "Bien the khong hop le");
            }
            if (item.quantity() < 1) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "So luong khong hop le");
            }
            ProductVariant variant = inventoryPort.findSellerVariant(sellerId, item.variantId())
                    .orElseThrow(() -> new OrderException(HttpStatus.BAD_REQUEST, "Bien the khong thuoc cua hang"));
            if (!inventoryPort.decrementStock(variant.id(), item.quantity())) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "Khong du ton kho cho san pham " + variant.productName());
            }
            Product product = catalogPort.loadSellerProduct(sellerId, variant.productId())
                    .orElseThrow(() -> new OrderException(HttpStatus.BAD_REQUEST, "San pham khong ton tai"));
            long unitPrice = variant.unitPrice() > 0 ? variant.unitPrice() : product.price();
            long lineTotal = Math.multiplyExact(unitPrice, item.quantity());
            subtotal = Math.addExact(subtotal, lineTotal);
            lines.add(new OrderLine(
                    null,
                    product.id(),
                    product.slug(),
                    product.name(),
                    product.image(),
                    blankToEmpty(variant.storage()),
                    blankToEmpty(variant.color()),
                    blankToEmpty(variant.colorName()),
                    item.quantity(),
                    unitPrice,
                    lineTotal
            ));
        }

        String storeName = blankToEmpty(command.storeName());
        if (storeName.isBlank()) {
            storeName = DEFAULT_POS_STORE;
        }
        String title = blankToEmpty(command.customerTitle()).toLowerCase(Locale.ROOT);
        if (!title.equals("anh") && !title.equals("chi")) {
            title = "anh";
        }
        String name = blankToEmpty(command.customerName());
        if (name.isBlank()) {
            name = DEFAULT_POS_CUSTOMER;
        }
        String phone = normalizeOptionalPhone(command.customerPhone());

        ShopOrder order = new ShopOrder(
                null,
                nextCode(),
                OrderStatus.COMPLETED,
                DeliveryType.STORE,
                paymentMethod,
                title,
                name,
                phone,
                DEFAULT_POS_CITY,
                DEFAULT_POS_DISTRICT,
                storeName,
                null,
                subtotal,
                0,
                0,
                subtotal,
                Instant.now(),
                List.copyOf(lines)
        );
        return orderPort.save(order);
    }

    @Override
    public ShopOrder getByCode(String code) {
        String normalized = required(code, "Ma don hang khong duoc de trong").toUpperCase(Locale.ROOT);
        return orderPort.findByCode(normalized)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
    }

    @Override
    public List<ShopOrder> list(String sellerEmail, String status, String deliveryType) {
        SellerMembership membership = requireMembership(sellerEmail);
        OrderStatus parsedStatus = parseOptionalStatus(status);
        DeliveryType parsedDelivery = parseOptionalDelivery(deliveryType);
        return orderPort.findSellerOrders(membership.sellerId(), parsedStatus, parsedDelivery);
    }

    @Override
    @Transactional
    public ShopOrder updateStatus(String sellerEmail, String code, String nextStatus) {
        SellerMembership membership = requireMembership(sellerEmail);
        String normalized = required(code, "Ma don hang khong duoc de trong").toUpperCase(Locale.ROOT);
        ShopOrder order = orderPort.findSellerOrderByCode(membership.sellerId(), normalized)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
        OrderStatus target = parseRequiredStatus(nextStatus);
        if (!isAllowedTransition(order.status(), target, order.deliveryType())) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Khong the chuyen trang thai don hang");
        }
        return orderPort.updateStatus(order.id(), target);
    }

    private SellerMembership requireMembership(String email) {
        if (email == null || email.isBlank()) {
            throw new OrderException(HttpStatus.FORBIDDEN, "Phien dang nhap khong hop le");
        }
        String normalized = email.toLowerCase(Locale.ROOT);
        return authAccountPort.findSellerMembershipByEmail(normalized)
                .or(() -> catalogPort.findSellerIdByEmail(normalized)
                        .map(id -> new SellerMembership(id, "Shop", SellerStaffRole.OWNER, normalized, "")))
                .orElseThrow(() -> new OrderException(HttpStatus.FORBIDDEN, "Tai khoan khong phai seller"));
    }

    private static boolean isAllowedTransition(OrderStatus current, OrderStatus next, DeliveryType deliveryType) {
        if (current == OrderStatus.CANCELLED || current == OrderStatus.COMPLETED) {
            return false;
        }
        if (next == OrderStatus.CANCELLED) {
            return current == OrderStatus.PENDING || current == OrderStatus.PROCESSING;
        }
        if (deliveryType == DeliveryType.SHIP) {
            return (current == OrderStatus.PENDING || current == OrderStatus.PROCESSING) && next == OrderStatus.SHIPPING
                    || current == OrderStatus.SHIPPING && next == OrderStatus.COMPLETED;
        }
        return (current == OrderStatus.PENDING || current == OrderStatus.PROCESSING) && next == OrderStatus.READY_FOR_PICKUP
                || current == OrderStatus.READY_FOR_PICKUP && next == OrderStatus.COMPLETED;
    }

    private long calcVoucherDiscount(String rawCode, long subtotal) {
        if (rawCode == null || rawCode.isBlank()) {
            return 0;
        }
        String code = rawCode.trim().toUpperCase(Locale.ROOT);
        if (!VOUCHERS.contains(code)) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Ma giam khong hop le");
        }
        return switch (code) {
            case "TECH100K" -> {
                if (subtotal < 5_000_000L) {
                    throw new OrderException(HttpStatus.BAD_REQUEST, "Don toi thieu 5.000.000d de dung TECH100K");
                }
                yield 100_000L;
            }
            case "TECH50K" -> {
                if (subtotal < 2_000_000L) {
                    throw new OrderException(HttpStatus.BAD_REQUEST, "Don toi thieu 2.000.000d de dung TECH50K");
                }
                yield 50_000L;
            }
            case "TECH10" -> {
                if (subtotal < 1_000_000L) {
                    throw new OrderException(HttpStatus.BAD_REQUEST, "Don toi thieu 1.000.000d de dung TECH10");
                }
                yield Math.min(300_000L, Math.round(subtotal * 0.10));
            }
            default -> 0L;
        };
    }

    private String nextCode() {
        for (int i = 0; i < 8; i++) {
            String code = "TS" + Instant.now().toEpochMilli() % 1_000_000_000L
                    + ThreadLocalRandom.current().nextInt(10, 99);
            if (!orderPort.existsByCode(code)) {
                return code;
            }
        }
        throw new OrderException(HttpStatus.INTERNAL_SERVER_ERROR, "Khong the tao ma don hang");
    }

    private static DeliveryType parseDelivery(String raw) {
        try {
            return DeliveryType.valueOf(required(raw, "Hinh thuc giao hang khong hop le").trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Hinh thuc giao hang khong hop le");
        }
    }

    private static DeliveryType parseOptionalDelivery(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        try {
            return DeliveryType.valueOf(raw.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Hinh thuc giao hang khong hop le");
        }
    }

    private static OrderStatus parseOptionalStatus(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        return parseRequiredStatus(raw);
    }

    private static OrderStatus parseRequiredStatus(String raw) {
        try {
            return OrderStatus.valueOf(required(raw, "Trang thai don hang khong hop le").trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Trang thai don hang khong hop le");
        }
    }

    private static PaymentMethod parsePayment(String raw, DeliveryType deliveryType) {
        PaymentMethod method;
        try {
            method = PaymentMethod.valueOf(required(raw, "Hinh thuc thanh toan khong hop le").trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Hinh thuc thanh toan khong hop le");
        }
        if (deliveryType == DeliveryType.SHIP && method != PaymentMethod.QR_TRANSFER) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Giao tan noi chi nhan thanh toan QR chuyen khoan");
        }
        if (deliveryType == DeliveryType.STORE
                && method != PaymentMethod.QR_TRANSFER
                && method != PaymentMethod.STORE_CASH) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Hinh thuc thanh toan khong hop le");
        }
        return method;
    }

    private static PaymentMethod parsePosPayment(String raw) {
        PaymentMethod method;
        try {
            method = PaymentMethod.valueOf(required(raw, "Hinh thuc thanh toan khong hop le").trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Hinh thuc thanh toan khong hop le");
        }
        if (method != PaymentMethod.STORE_CASH && method != PaymentMethod.QR_TRANSFER) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Hinh thuc thanh toan khong hop le");
        }
        return method;
    }

    private static String normalizeOptionalPhone(String raw) {
        if (raw == null || raw.isBlank()) {
            return DEFAULT_POS_PHONE;
        }
        String phone = raw.replaceAll("\\D", "");
        if (!phone.matches("0\\d{9}")) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "So dien thoai khong hop le");
        }
        return phone;
    }

    private static String normalizeTitle(String raw) {
        String value = required(raw, "Danh xung khong hop le").trim().toLowerCase(Locale.ROOT);
        if (!value.equals("anh") && !value.equals("chi")) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Danh xung khong hop le");
        }
        return value;
    }

    private static String normalizePhone(String raw) {
        String phone = required(raw, "So dien thoai khong duoc de trong").replaceAll("\\D", "");
        if (!phone.matches("0\\d{9}")) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "So dien thoai khong hop le");
        }
        return phone;
    }

    private static Long parseProductId(String raw) {
        try {
            return Long.parseLong(required(raw, "San pham khong hop le"));
        } catch (NumberFormatException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "San pham khong hop le");
        }
    }

    private static String required(String value, String message) {
        if (value == null || value.isBlank()) {
            throw new OrderException(HttpStatus.BAD_REQUEST, message);
        }
        return value.trim();
    }

    private static String blankToEmpty(String value) {
        return value == null ? "" : value.trim();
    }

    private static String blankToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }
}
