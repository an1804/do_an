package backend.order.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.service.CheckoutVariantPolicy;
import backend.auth.application.model.AdminSellerAccount;
import backend.order.application.model.ShopSalesReport;
import backend.order.application.model.StaffPerformanceReport;
import backend.order.application.port.in.CreateOrderUseCase;
import backend.order.application.port.in.CreatePosSaleUseCase;
import backend.order.application.port.in.ExpireUnpaidQrOrdersUseCase;
import backend.order.application.port.in.UpdateAdminOrderStatusUseCase;
import backend.order.application.port.in.query.GetAdminSalesReportUseCase;
import backend.order.application.port.in.query.GetAdminStaffPerformanceUseCase;
import backend.order.application.port.in.query.GetOrderByCodeUseCase;
import backend.order.application.port.in.query.GetShopSalesReportUseCase;
import backend.order.application.port.in.query.ListAdminOrdersUseCase;
import backend.order.application.port.in.query.ListCustomerOrdersUseCase;
import backend.order.application.port.in.query.ListSellerOrdersUseCase;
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
import backend.order.domain.model.SalesChannel;
import backend.order.domain.model.ShopOrder;
import backend.order.domain.service.OrderPaymentPolicy;
import backend.order.domain.service.OrderStatusPolicy;
import backend.order.domain.service.ShopSalesReportCalculator;
import backend.order.domain.service.StaffPerformanceCalculator;
import backend.giftvoucher.application.port.in.IssueGiftVouchersForOrderUseCase;
import backend.giftvoucher.application.port.in.ResolveGiftVoucherDiscountUseCase;
import backend.loyalty.application.port.in.AwardLoyaltyForOrderUseCase;
import backend.loyalty.application.port.in.RedeemLoyaltyPointsUseCase;
import backend.flashsale.application.port.in.ResolveLiveFlashPriceUseCase;
import backend.membership.application.port.in.RefreshMembershipForOrderUseCase;
import backend.shared.exception.CatalogException;
import backend.shared.exception.OrderException;
import backend.voucher.application.port.in.ResolveVoucherDiscountUseCase;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Service
@Transactional(readOnly = true)
public class OrderUseCaseService implements
        CreateOrderUseCase,
        CreatePosSaleUseCase,
        GetOrderByCodeUseCase,
        ListCustomerOrdersUseCase,
        ListSellerOrdersUseCase,
        UpdateSellerOrderStatusUseCase,
        GetShopSalesReportUseCase,
        ListAdminOrdersUseCase,
        UpdateAdminOrderStatusUseCase,
        GetAdminSalesReportUseCase,
        GetAdminStaffPerformanceUseCase {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final String DEFAULT_POS_STORE = "TechStore Cầu Giấy";
    private static final String DEFAULT_POS_CITY = "Hà Nội";
    private static final String DEFAULT_POS_DISTRICT = "Cầu Giấy";
    private static final String DEFAULT_POS_CUSTOMER = "Khách lẻ";

    private final OrderPort orderPort;
    private final CatalogPort catalogPort;
    private final InventoryPort inventoryPort;
    private final AuthAccountPort authAccountPort;
    private final ResolveVoucherDiscountUseCase resolveVoucherDiscountUseCase;
    private final ResolveGiftVoucherDiscountUseCase resolveGiftVoucherDiscountUseCase;
    private final IssueGiftVouchersForOrderUseCase issueGiftVouchersForOrderUseCase;
    private final RedeemLoyaltyPointsUseCase redeemLoyaltyPointsUseCase;
    private final AwardLoyaltyForOrderUseCase awardLoyaltyForOrderUseCase;
    private final RefreshMembershipForOrderUseCase refreshMembershipForOrderUseCase;
    private final ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase;
    private final OrderCancellationService orderCancellationService;
    private final ExpireUnpaidQrOrdersUseCase expireUnpaidQrOrdersUseCase;
    private final String shopOwnerEmail;
    private final int paymentExpirationSeconds;

    public OrderUseCaseService(
            OrderPort orderPort,
            CatalogPort catalogPort,
            InventoryPort inventoryPort,
            AuthAccountPort authAccountPort,
            ResolveVoucherDiscountUseCase resolveVoucherDiscountUseCase,
            ResolveGiftVoucherDiscountUseCase resolveGiftVoucherDiscountUseCase,
            IssueGiftVouchersForOrderUseCase issueGiftVouchersForOrderUseCase,
            RedeemLoyaltyPointsUseCase redeemLoyaltyPointsUseCase,
            AwardLoyaltyForOrderUseCase awardLoyaltyForOrderUseCase,
            RefreshMembershipForOrderUseCase refreshMembershipForOrderUseCase,
            ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase,
            OrderCancellationService orderCancellationService,
            ExpireUnpaidQrOrdersUseCase expireUnpaidQrOrdersUseCase,
            @Value("${app.seed.seller-email}") String shopOwnerEmail,
            @Value("${app.sepay.payment-expiration-seconds:300}") int paymentExpirationSeconds
    ) {
        this.orderPort = orderPort;
        this.catalogPort = catalogPort;
        this.inventoryPort = inventoryPort;
        this.authAccountPort = authAccountPort;
        this.resolveVoucherDiscountUseCase = resolveVoucherDiscountUseCase;
        this.resolveGiftVoucherDiscountUseCase = resolveGiftVoucherDiscountUseCase;
        this.issueGiftVouchersForOrderUseCase = issueGiftVouchersForOrderUseCase;
        this.redeemLoyaltyPointsUseCase = redeemLoyaltyPointsUseCase;
        this.awardLoyaltyForOrderUseCase = awardLoyaltyForOrderUseCase;
        this.refreshMembershipForOrderUseCase = refreshMembershipForOrderUseCase;
        this.resolveLiveFlashPriceUseCase = resolveLiveFlashPriceUseCase;
        this.orderCancellationService = orderCancellationService;
        this.expireUnpaidQrOrdersUseCase = expireUnpaidQrOrdersUseCase;
        this.shopOwnerEmail = shopOwnerEmail;
        this.paymentExpirationSeconds = paymentExpirationSeconds;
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

        enforceNoOpenUnpaidQrOrder(phone);
        assertPointsBelongToBuyer(command, phone);

        String orderCode = nextCode();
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
            ProductVariant variant = CheckoutVariantPolicy.resolve(
                            inventoryPort.findByProductId(productId),
                            storage,
                            color,
                            blankToEmpty(item.colorName())
                    )
                    .orElseThrow(() -> new OrderException(
                            HttpStatus.BAD_REQUEST,
                            "Bien the khong ton tai hoac da ngung ban: " + product.name()
                    ));

            OptionalFlashPrice flash = resolveCheckoutPrice(product, variant);
            if (item.unitPrice() != flash.unitPrice()) {
                throw new OrderException(
                        HttpStatus.BAD_REQUEST,
                        "Gia san pham khong hop le (flash/sale da doi). Tai lai gio hang."
                );
            }

            Long flashSaleItemId = null;
            if (flash.flash()) {
                flashSaleItemId = resolveLiveFlashPriceUseCase.consumeLive(productId, item.quantity())
                        .orElseThrow(() -> new OrderException(
                                HttpStatus.BAD_REQUEST,
                                "Flash sale da het so luong: " + product.name()
                        ));
            }
            if (!inventoryPort.decrementStock(variant.id(), item.quantity(), "system", "ONLINE_SALE", orderCode)) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "Khong du ton kho cho san pham " + product.name());
            }

            long lineTotal = Math.multiplyExact(flash.unitPrice(), item.quantity());
            subtotal = Math.addExact(subtotal, lineTotal);
            String colorName = blankToEmpty(variant.colorName());
            if (colorName.isBlank()) {
                colorName = blankToEmpty(item.colorName());
            }
            lines.add(new OrderLine(
                    null,
                    product.id(),
                    product.slug(),
                    product.name(),
                    product.image(),
                    blankToEmpty(variant.storage()),
                    blankToEmpty(variant.color()),
                    colorName,
                    item.quantity(),
                    flash.unitPrice(),
                    lineTotal,
                    flashSaleItemId
            ));
        }

        long voucherDiscount = calcVoucherDiscount(command.voucherCode(), phone, lines, orderCode, subtotal);
        long afterVoucher = Math.max(0, subtotal - voucherDiscount);
        // Debit immediately for every payment method so a later QR confirm cannot fail after money arrives.
        long pointsDiscount = redeemPoints(phone, command.usePoints(), afterVoucher);
        long total = Math.max(0, afterVoucher - pointsDiscount);
        boolean pointsRedeemed = pointsDiscount > 0;

        // QR online: PENDING until SePay confirms; cash-at-store can proceed as PROCESSING.
        OrderStatus initialStatus = paymentMethod == PaymentMethod.QR_TRANSFER
                ? OrderStatus.PENDING
                : OrderStatus.PROCESSING;
        Instant paidAt = paymentMethod == PaymentMethod.STORE_CASH ? Instant.now() : null;
        ShopOrder order = new ShopOrder(
                null,
                orderCode,
                initialStatus,
                deliveryType,
                paymentMethod,
                SalesChannel.ONLINE,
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
                null,
                paidAt,
                null,
                pointsRedeemed,
                List.copyOf(lines)
        );
        ShopOrder saved = orderPort.save(order);
        if (paymentMethod == PaymentMethod.QR_TRANSFER && total == 0L) {
            return orderPort.markPaid(saved.id(), Instant.now());
        }
        return saved;
    }

    @Override
    @Transactional
    public ShopOrder createPosSale(CreatePosSaleCommand command) {
        Long sellerId = requireMembership(command.sellerEmail()).sellerId();
        PaymentMethod paymentMethod = parsePosPayment(command.paymentMethod());
        if (command.items() == null || command.items().isEmpty()) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Gio hang trong");
        }

        String orderCode = nextCode();
        String soldBy = command.sellerEmail() == null
                ? null
                : command.sellerEmail().trim().toLowerCase(Locale.ROOT);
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
            if (!inventoryPort.decrementStock(
                    variant.id(),
                    item.quantity(),
                    soldBy == null ? "system" : soldBy,
                    "POS_SALE",
                    orderCode
            )) {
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
                    lineTotal,
                    null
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

        long voucherDiscount = calcVoucherDiscount(command.voucherCode(), phone, lines, orderCode, subtotal);
        long total = Math.max(0, subtotal - voucherDiscount);
        String voucherCode = blankToNull(
                command.voucherCode() == null ? null : command.voucherCode().trim().toUpperCase(Locale.ROOT)
        );

        Instant now = Instant.now();
        boolean qrPending = paymentMethod == PaymentMethod.QR_TRANSFER;
        ShopOrder order = new ShopOrder(
                null,
                orderCode,
                qrPending ? OrderStatus.PENDING : OrderStatus.COMPLETED,
                DeliveryType.STORE,
                paymentMethod,
                SalesChannel.POS,
                title,
                name,
                phone,
                DEFAULT_POS_CITY,
                DEFAULT_POS_DISTRICT,
                storeName,
                voucherDiscount > 0 ? voucherCode : null,
                subtotal,
                voucherDiscount,
                0,
                total,
                now,
                qrPending ? null : now,
                qrPending ? null : now,
                soldBy,
                false,
                List.copyOf(lines)
        );
        ShopOrder saved = orderPort.save(order);
        if (!qrPending) {
            refreshMembershipForOrderUseCase.refreshIfEligible(saved);
            awardLoyaltyForOrderUseCase.awardIfEligible(saved);
            issueGiftVouchersForOrderUseCase.issueIfEligible(saved);
        }
        return saved;
    }

    @Override
    public ShopOrder getByCode(String code) {
        String normalized = required(code, "Ma don hang khong duoc de trong").toUpperCase(Locale.ROOT);
        return orderPort.findByCode(normalized)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
    }

    public ShopOrder getVisibleByCode(String code, String viewerEmail, String viewerRole, String phoneProof) {
        ShopOrder order = getByCode(code);
        if (canViewOrder(order, viewerEmail, viewerRole, phoneProof)) {
            return order;
        }
        throw new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang");
    }

    @Override
    public List<ShopOrder> listForCustomer(String customerEmail, String status) {
        if (customerEmail == null || customerEmail.isBlank()) {
            throw new OrderException(HttpStatus.FORBIDDEN, "Phien dang nhap khong hop le");
        }
        String phone = authAccountPort.findCustomerPhoneByEmail(customerEmail.trim().toLowerCase(Locale.ROOT))
                .orElse(null);
        if (phone == null || phone.isBlank()) {
            return List.of();
        }
        String digits = phone.replaceAll("\\D", "");
        List<OrderStatus> statusFilter = resolveCustomerStatusFilter(status);
        return orderPort.findByCustomerPhone(digits, statusFilter);
    }

    @Override
    public List<ShopOrder> list(String sellerEmail, String status, String deliveryType, String mine, String category) {
        SellerMembership membership = requireMembership(sellerEmail);
        String scope = mine == null ? "" : mine.trim().toLowerCase(Locale.ROOT);
        if ("sold".equals(scope)) {
            return orderPort.findSellerOrdersBySoldBy(membership.sellerId(), membership.email());
        }
        if (!scope.isBlank()) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Tham so mine khong hop le (chi chap nhan sold)");
        }
        List<OrderStatus> statusFilter = resolveSellerStatusFilter(status);
        DeliveryType parsedDelivery = parseOptionalDelivery(deliveryType);
        return orderPort.findSellerOrders(membership.sellerId(), statusFilter, parsedDelivery, category);
    }

    @Override
    @Transactional
    public ShopOrder updateStatus(String sellerEmail, String code, String nextStatus) {
        SellerMembership membership = requireMembership(sellerEmail);
        String normalized = required(code, "Ma don hang khong duoc de trong").toUpperCase(Locale.ROOT);
        ShopOrder order = orderPort.findSellerOrderByCode(membership.sellerId(), normalized)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
        OrderStatus target = parseRequiredStatus(nextStatus);
        if (!OrderStatusPolicy.canTransition(
                order.status(),
                target,
                order.deliveryType(),
                order.isPaid(),
                order.paymentMethod()
        )) {
            throw new OrderException(HttpStatus.BAD_REQUEST, unpaidAdvanceMessage(order, target));
        }
        String attributeSoldBy = null;
        if (target == OrderStatus.COMPLETED
                && order.deliveryType() == DeliveryType.STORE
                && (order.soldByEmail() == null || order.soldByEmail().isBlank())) {
            // O2O: khách đặt online nhận tại CN — gán NV hoàn tất đơn vào KPI cá nhân
            attributeSoldBy = membership.email();
        }
        if (target == OrderStatus.CANCELLED) {
            return orderCancellationService.cancel(order, "ORDER_CANCEL", false)
                    .orElseThrow(() -> new OrderException(HttpStatus.CONFLICT, "Don hang da duoc xu ly"));
        }
        ShopOrder updated = orderPort.updateStatus(order.id(), target, attributeSoldBy);
        if (target == OrderStatus.COMPLETED) {
            refreshMembershipForOrderUseCase.refreshIfEligible(updated);
            awardLoyaltyForOrderUseCase.awardIfEligible(updated);
            issueGiftVouchersForOrderUseCase.issueIfEligible(updated);
        }
        return updated;
    }

    @Override
    public List<ShopOrder> listAll(String status, String deliveryType, String query, String category) {
        List<OrderStatus> statusFilter = resolveSellerStatusFilter(status);
        DeliveryType parsedDelivery = parseOptionalDelivery(deliveryType);
        return orderPort.findAllOrders(statusFilter, parsedDelivery, query, category);
    }

    @Override
    @Transactional
    public ShopOrder updateStatus(String code, String nextStatus) {
        String normalized = required(code, "Ma don hang khong duoc de trong").toUpperCase(Locale.ROOT);
        ShopOrder order = orderPort.findByCode(normalized)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
        OrderStatus target = parseRequiredStatus(nextStatus);
        if (!OrderStatusPolicy.canTransition(
                order.status(),
                target,
                order.deliveryType(),
                order.isPaid(),
                order.paymentMethod()
        )) {
            throw new OrderException(HttpStatus.BAD_REQUEST, unpaidAdvanceMessage(order, target));
        }
        if (target == OrderStatus.CANCELLED) {
            return orderCancellationService.cancel(order, "ORDER_CANCEL", false)
                    .orElseThrow(() -> new OrderException(HttpStatus.CONFLICT, "Don hang da duoc xu ly"));
        }
        ShopOrder updated = orderPort.updateStatus(order.id(), target);
        if (target == OrderStatus.COMPLETED) {
            refreshMembershipForOrderUseCase.refreshIfEligible(updated);
            awardLoyaltyForOrderUseCase.awardIfEligible(updated);
            issueGiftVouchersForOrderUseCase.issueIfEligible(updated);
        }
        return updated;
    }

    @Override
    public ShopSalesReport getReport(String period, String date, String branch) {
        return buildSalesReport(requireShopSellerId(), period, date, branch);
    }

    @Override
    public ShopSalesReport getReport(String sellerEmail, String period, String date, String branch) {
        SellerMembership membership = requireMembership(sellerEmail);
        return buildSalesReport(membership.sellerId(), period, date, branch);
    }

    @Override
    public StaffPerformanceReport getStaffPerformance(String period, String date) {
        Long sellerId = requireShopSellerId();
        PeriodWindow window = resolvePeriodWindow(period, date);
        List<ShopOrder> completed = orderPort.findSellerCompletedOrdersBetween(sellerId, window.from(), window.to());
        var rows = StaffPerformanceCalculator.summarize(completed);
        Map<String, AdminSellerAccount> accountsByEmail = new HashMap<>();
        for (AdminSellerAccount account : authAccountPort.listSellerAccounts(sellerId)) {
            if (account.email() != null) {
                accountsByEmail.put(account.email().trim().toLowerCase(Locale.ROOT), account);
            }
        }

        List<StaffPerformanceReport.StaffLine> staffLines = new ArrayList<>();
        for (var row : rows) {
            AdminSellerAccount account = accountsByEmail.remove(row.email());
            staffLines.add(toStaffLine(row, account));
        }
        // Staff with zero sales in period still appear (rank after performers)
        int nextRank = staffLines.size() + 1;
        List<AdminSellerAccount> zeroSales = accountsByEmail.values().stream()
                .sorted((a, b) -> {
                    String an = a.fullName() == null ? "" : a.fullName();
                    String bn = b.fullName() == null ? "" : b.fullName();
                    return an.compareToIgnoreCase(bn);
                })
                .toList();
        for (AdminSellerAccount account : zeroSales) {
            staffLines.add(new StaffPerformanceReport.StaffLine(
                    nextRank++,
                    account.email(),
                    account.fullName() == null ? "" : account.fullName(),
                    account.employeeCode() == null ? "" : account.employeeCode(),
                    account.staffRole() == null ? "" : account.staffRole(),
                    null,
                    account.enabled(),
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
            ));
        }

        // Enrich storeName for ranked rows that had account
        return new StaffPerformanceReport(window.periodLabel(), window.from().toString(), window.to().toString(), staffLines);
    }

    private StaffPerformanceReport.StaffLine toStaffLine(
            StaffPerformanceCalculator.StaffRow row,
            AdminSellerAccount account
    ) {
        return new StaffPerformanceReport.StaffLine(
                row.rank(),
                row.email(),
                account == null || account.fullName() == null ? row.email() : account.fullName(),
                account == null || account.employeeCode() == null ? "" : account.employeeCode(),
                account == null || account.staffRole() == null ? "" : account.staffRole(),
                null,
                account == null || account.enabled(),
                row.orderCount(),
                row.itemUnits(),
                row.revenue(),
                row.morningOrders(),
                row.morningRevenue(),
                row.afternoonOrders(),
                row.afternoonRevenue(),
                row.eveningOrders(),
                row.eveningRevenue()
        );
    }

    private PeriodWindow resolvePeriodWindow(String period, String date) {
        String normalizedPeriod = period == null ? "day" : period.trim().toLowerCase(Locale.ROOT);
        LocalDate anchor = parseAnchorDate(date);
        Instant from;
        Instant to;
        String periodLabel;
        if ("month".equals(normalizedPeriod)) {
            LocalDate monthStart = anchor.withDayOfMonth(1);
            from = monthStart.atStartOfDay(BUSINESS_ZONE).toInstant();
            to = monthStart.plusMonths(1).atStartOfDay(BUSINESS_ZONE).toInstant();
            periodLabel = "month";
        } else if ("day".equals(normalizedPeriod) || normalizedPeriod.isBlank()) {
            from = anchor.atStartOfDay(BUSINESS_ZONE).toInstant();
            to = anchor.plusDays(1).atStartOfDay(BUSINESS_ZONE).toInstant();
            periodLabel = "day";
        } else {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Ky bao cao khong hop le (day|month)");
        }
        return new PeriodWindow(periodLabel, from, to);
    }

    private record PeriodWindow(String periodLabel, Instant from, Instant to) {
    }

    private ShopSalesReport buildSalesReport(Long sellerId, String period, String date, String branch) {
        PeriodWindow window = resolvePeriodWindow(period, date);
        Instant from = window.from();
        Instant to = window.to();
        String periodLabel = window.periodLabel();

        String branchFilter = blankToEmpty(branch);
        if (branchFilter.isBlank()) {
            branchFilter = DEFAULT_POS_DISTRICT;
        }

        var summary = ShopSalesReportCalculator.summarize(
                orderPort.findSellerCompletedOrdersBetween(sellerId, from, to),
                branchFilter
        );
        return new ShopSalesReport(
                periodLabel,
                from.toString(),
                to.toString(),
                branchFilter,
                summary.orderCount(),
                summary.itemUnits(),
                summary.grossTotal(),
                summary.cashTotal(),
                summary.qrTotal(),
                summary.posTotal(),
                summary.onlineTotal(),
                summary.topSellers().stream()
                        .map(row -> new ShopSalesReport.TopSellerLine(
                                row.rank(),
                                row.label(),
                                row.quantity(),
                                row.revenue()
                        ))
                        .toList()
        );
    }

    private Long requireShopSellerId() {
        String email = shopOwnerEmail == null ? "" : shopOwnerEmail.toLowerCase(Locale.ROOT);
        return catalogPort.findSellerIdByEmail(email)
                .orElseThrow(() -> new OrderException(HttpStatus.INTERNAL_SERVER_ERROR, "Chua cau hinh shop ban hang"));
    }

    private LocalDate parseAnchorDate(String raw) {
        if (raw == null || raw.isBlank()) {
            return LocalDate.now(BUSINESS_ZONE);
        }
        try {
            return LocalDate.parse(raw.trim());
        } catch (DateTimeParseException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Ngay bao cao khong hop le (yyyy-MM-dd)");
        }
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

    private long calcVoucherDiscount(
            String rawCode,
            String phone,
            List<OrderLine> lines,
            String orderCode,
            long subtotal
    ) {
        try {
            if (rawCode == null || rawCode.isBlank()) {
                return 0L;
            }
            String redeemCategory = resolveGiftVoucherDiscountUseCase.peekRedeemCategory(rawCode);
            if (!redeemCategory.isBlank()) {
                long eligible = categorySubtotal(lines, redeemCategory);
                return resolveGiftVoucherDiscountUseCase.resolveAndConsume(
                        rawCode,
                        phone,
                        eligible,
                        orderCode
                );
            }
            return resolveVoucherDiscountUseCase.resolveDiscount(rawCode, subtotal, phone);
        } catch (CatalogException ex) {
            throw new OrderException(ex.getStatus(), ex.getMessage());
        }
    }

    private long categorySubtotal(List<OrderLine> lines, String categorySlug) {
        if (lines == null || lines.isEmpty() || categorySlug == null || categorySlug.isBlank()) {
            return 0L;
        }
        String target = categorySlug.trim().toLowerCase(Locale.ROOT);
        long sum = 0L;
        for (OrderLine line : lines) {
            if (line.productId() == null) {
                continue;
            }
            Product product = catalogPort.loadProductById(line.productId()).orElse(null);
            if (product == null || product.category() == null) {
                continue;
            }
            if (target.equals(product.category().trim().toLowerCase(Locale.ROOT))) {
                sum = Math.addExact(sum, line.lineTotal());
            }
        }
        return sum;
    }

    private void assertPointsBelongToBuyer(CreateOrderCommand command, String phone) {
        if (!command.usePoints()) {
            return;
        }
        String role = command.buyerRole() == null ? "" : command.buyerRole().trim().toUpperCase(Locale.ROOT);
        if (!"CUSTOMER".equals(role) || command.buyerEmail() == null || command.buyerEmail().isBlank()) {
            throw new OrderException(HttpStatus.FORBIDDEN, "Can dang nhap tai khoan de dung diem tich luy");
        }
        String accountPhone = authAccountPort.findCustomerPhoneByEmail(command.buyerEmail().trim().toLowerCase(Locale.ROOT))
                .orElse("");
        String digits = accountPhone.replaceAll("\\D", "");
        if (digits.isBlank() || !digits.equals(phone)) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Chi duoc dung diem cua so dien thoai tai khoan");
        }
    }

    private OptionalFlashPrice resolveCheckoutPrice(Product product, ProductVariant variant) {
        var flash = resolveLiveFlashPriceUseCase.priceForProduct(product.id());
        if (flash.isPresent()) {
            return new OptionalFlashPrice(flash.get(), true);
        }
        long unitPrice = variant.unitPrice() > 0 ? variant.unitPrice() : product.price();
        return new OptionalFlashPrice(unitPrice, false);
    }

    private record OptionalFlashPrice(long unitPrice, boolean flash) {
    }

    private long redeemPoints(String phone, boolean usePoints, long afterVoucher) {
        try {
            return redeemLoyaltyPointsUseCase.redeemByPhone(phone, usePoints, afterVoucher);
        } catch (CatalogException ex) {
            throw new OrderException(ex.getStatus(), ex.getMessage());
        }
    }

    /**
     * One unpaid QR at a time: block new checkout until the open QR order is paid or expired.
     * Expired PENDING QR orders are cancelled (stock + points restored) so the customer can continue.
     */
    private void enforceNoOpenUnpaidQrOrder(String phone) {
        List<ShopOrder> open = orderPort.findUnpaidQrPendingByPhone(phone);
        if (open.isEmpty()) {
            return;
        }
        Instant now = Instant.now();
        ShopOrder blocking = null;
        for (ShopOrder existing : open) {
            ShopOrder settled = expireUnpaidQrOrdersUseCase.settleUnpaidQr(existing);
            if (settled.status() == OrderStatus.CANCELLED || settled.isPaid()) {
                continue;
            }
            if (isPaymentExpired(settled.createdAt(), now)) {
                expireUnpaidQrOrdersUseCase.settleUnpaidQr(settled);
            } else if (blocking == null) {
                blocking = settled;
            }
        }
        if (blocking != null) {
            throw new OrderException(
                    HttpStatus.CONFLICT,
                    "Ban con don " + blocking.code() + " chua thanh toan QR. Vui long thanh toan hoac cho het han truoc khi dat don moi."
            );
        }
    }

    private boolean isPaymentExpired(Instant createdAt, Instant now) {
        if (paymentExpirationSeconds <= 0) {
            return false;
        }
        Instant base = createdAt == null ? now : createdAt;
        return now.isAfter(base.plusSeconds(paymentExpirationSeconds));
    }

    private boolean canViewOrder(ShopOrder order, String viewerEmail, String viewerRole, String phoneProof) {
        String role = viewerRole == null ? "" : viewerRole.trim().toUpperCase(Locale.ROOT);
        if ("ADMIN".equals(role)) {
            return true;
        }
        if ("SELLER".equals(role) && viewerEmail != null && !viewerEmail.isBlank()) {
            String email = viewerEmail.trim().toLowerCase(Locale.ROOT);
            Long sellerId = authAccountPort.findSellerMembershipByEmail(email)
                    .map(SellerMembership::sellerId)
                    .or(() -> catalogPort.findSellerIdByEmail(email))
                    .orElse(null);
            return sellerId != null && orderPort.findSellerOrderByCode(sellerId, order.code()).isPresent();
        }
        String orderPhone = order.customerPhone() == null ? "" : order.customerPhone().replaceAll("\\D", "");
        String proof = phoneProof == null ? "" : phoneProof.replaceAll("\\D", "");
        if (!proof.isBlank() && proof.equals(orderPhone)) {
            return true;
        }
        if (viewerEmail == null || viewerEmail.isBlank()) {
            return false;
        }
        String accountPhone = authAccountPort.findCustomerPhoneByEmail(viewerEmail.trim().toLowerCase(Locale.ROOT))
                .orElse("");
        String digits = accountPhone.replaceAll("\\D", "");
        return !digits.isBlank() && digits.equals(orderPhone);
    }

    private static String unpaidAdvanceMessage(ShopOrder order, OrderStatus target) {
        if (target != OrderStatus.CANCELLED && order != null && !order.isPaid()) {
            return "Don QR chua thanh toan, khong the chuyen trang thai";
        }
        if (target == OrderStatus.CANCELLED
                && order != null
                && order.isPaid()
                && order.paymentMethod() == PaymentMethod.QR_TRANSFER) {
            return "Don QR da thanh toan, khong the huy khi chua co hoan tien";
        }
        return "Khong the chuyen trang thai don hang";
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

    private static List<OrderStatus> resolveCustomerStatusFilter(String raw) {
        if (raw == null || raw.isBlank() || "ALL".equalsIgnoreCase(raw.trim())) {
            return List.of();
        }
        String normalized = raw.trim().toUpperCase(Locale.ROOT);
        return switch (normalized) {
            case "RECEIVING", "WAITING", "PENDING", "PROCESSING" ->
                    List.of(OrderStatus.PENDING, OrderStatus.PROCESSING);
            case "SHIPPING" -> List.of(OrderStatus.SHIPPING, OrderStatus.READY_FOR_PICKUP);
            case "COMPLETED" -> List.of(OrderStatus.COMPLETED);
            case "CANCELLED" -> List.of(OrderStatus.CANCELLED);
            default -> throw new OrderException(HttpStatus.BAD_REQUEST, "Trang thai don hang khong hop le");
        };
    }

    /**
     * "Chờ xử lý" covers both PENDING and PROCESSING (legacy + current create paths).
     */
    private static List<OrderStatus> resolveSellerStatusFilter(String raw) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }
        String normalized = raw.trim().toUpperCase(Locale.ROOT);
        if ("WAITING".equals(normalized) || "PENDING".equals(normalized) || "PROCESSING".equals(normalized)) {
            return List.of(OrderStatus.PENDING, OrderStatus.PROCESSING);
        }
        try {
            return List.of(OrderStatus.valueOf(normalized));
        } catch (IllegalArgumentException ex) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Trang thai don hang khong hop le");
        }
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
        if (!OrderPaymentPolicy.isAllowedForDelivery(method, deliveryType)) {
            if (deliveryType == DeliveryType.SHIP) {
                throw new OrderException(HttpStatus.BAD_REQUEST, "Giao tan noi chi nhan thanh toan QR chuyen khoan");
            }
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
        if (!OrderPaymentPolicy.isAllowedForPos(method)) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Hinh thuc thanh toan khong hop le");
        }
        return method;
    }

    private static String normalizeOptionalPhone(String raw) {
        if (raw == null || raw.isBlank()) {
            return "";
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
