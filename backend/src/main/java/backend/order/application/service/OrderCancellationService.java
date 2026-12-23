package backend.order.application.service;

import backend.flashsale.application.port.in.ResolveLiveFlashPriceUseCase;
import backend.giftvoucher.application.port.in.ResolveGiftVoucherDiscountUseCase;
import backend.inventory.application.port.out.InventoryPort;
import backend.loyalty.application.port.in.RedeemLoyaltyPointsUseCase;
import backend.order.application.port.out.OrderPort;
import backend.order.domain.model.OrderLine;
import backend.order.domain.model.ShopOrder;
import backend.voucher.application.port.in.ResolveVoucherDiscountUseCase;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

/**
 * Cancels an open order once and restores stock, voucher, gift voucher, and redeemed points.
 */
@Service
public class OrderCancellationService {

    private final OrderPort orderPort;
    private final InventoryPort inventoryPort;
    private final RedeemLoyaltyPointsUseCase redeemLoyaltyPointsUseCase;
    private final ResolveVoucherDiscountUseCase resolveVoucherDiscountUseCase;
    private final ResolveGiftVoucherDiscountUseCase resolveGiftVoucherDiscountUseCase;
    private final ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase;

    public OrderCancellationService(
            OrderPort orderPort,
            InventoryPort inventoryPort,
            RedeemLoyaltyPointsUseCase redeemLoyaltyPointsUseCase,
            ResolveVoucherDiscountUseCase resolveVoucherDiscountUseCase,
            ResolveGiftVoucherDiscountUseCase resolveGiftVoucherDiscountUseCase,
            ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase
    ) {
        this.orderPort = orderPort;
        this.inventoryPort = inventoryPort;
        this.redeemLoyaltyPointsUseCase = redeemLoyaltyPointsUseCase;
        this.resolveVoucherDiscountUseCase = resolveVoucherDiscountUseCase;
        this.resolveGiftVoucherDiscountUseCase = resolveGiftVoucherDiscountUseCase;
        this.resolveLiveFlashPriceUseCase = resolveLiveFlashPriceUseCase;
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public Optional<ShopOrder> cancel(ShopOrder order, String stockChangeType, boolean unpaidOnly) {
        if (order == null || order.id() == null) {
            return Optional.empty();
        }
        Optional<ShopOrder> cancelled = orderPort.cancelIfOpen(order.id(), unpaidOnly);
        if (cancelled.isEmpty()) {
            return Optional.empty();
        }
        ShopOrder closed = cancelled.get();
        restoreStock(closed, stockChangeType);
        restorePromotions(closed);
        refundPoints(closed);
        return orderPort.findByCode(closed.code());
    }

    private void restoreStock(ShopOrder order, String stockChangeType) {
        if (order.items() == null) {
            return;
        }
        String reason = stockChangeType == null || stockChangeType.isBlank() ? "ORDER_CANCEL" : stockChangeType;
        for (OrderLine line : order.items()) {
            if (line.productId() == null || line.quantity() < 1) {
                continue;
            }
            if (line.flashSaleItemId() != null) {
                resolveLiveFlashPriceUseCase.release(line.flashSaleItemId(), line.quantity());
            }
            inventoryPort.findByProductVariant(
                            line.productId(),
                            line.storage() == null ? "" : line.storage(),
                            line.color() == null ? "" : line.color()
                    )
                    .or(() -> inventoryPort.findByProductId(line.productId()).stream()
                            .filter(variant -> same(variant.color(), line.color())
                                    || same(variant.colorName(), line.colorName()))
                            .findFirst())
                    .ifPresent(variant -> inventoryPort.incrementStock(
                            variant.id(),
                            line.quantity(),
                            "system",
                            reason,
                            order.code()
                    ));
        }
    }

    private void restorePromotions(ShopOrder order) {
        if (order.voucherDiscount() < 1 || order.voucherCode() == null || order.voucherCode().isBlank()) {
            return;
        }
        String giftCategory = resolveGiftVoucherDiscountUseCase.peekRedeemCategory(order.voucherCode());
        if (giftCategory != null && !giftCategory.isBlank()) {
            resolveGiftVoucherDiscountUseCase.releaseConsumed(order.voucherCode(), order.code());
            return;
        }
        resolveVoucherDiscountUseCase.releaseConsumed(order.voucherCode());
    }

    private void refundPoints(ShopOrder order) {
        if (order.pointsDiscount() < 1 || !order.pointsRedeemed()) {
            return;
        }
        if (!orderPort.clearPointsRedeemed(order.id())) {
            return;
        }
        redeemLoyaltyPointsUseCase.refundRedeemDiscount(order.customerPhone(), order.pointsDiscount());
    }

    private static boolean same(String left, String right) {
        String a = left == null ? "" : left.trim();
        String b = right == null ? "" : right.trim();
        return a.equalsIgnoreCase(b);
    }
}
