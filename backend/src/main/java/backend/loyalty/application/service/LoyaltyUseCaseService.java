package backend.loyalty.application.service;

import backend.loyalty.application.port.in.AwardLoyaltyForOrderUseCase;
import backend.loyalty.application.port.in.GetCustomerLoyaltyUseCase;
import backend.loyalty.application.port.in.GetLoyaltySettingsUseCase;
import backend.loyalty.application.port.in.RedeemLoyaltyPointsUseCase;
import backend.loyalty.application.port.in.UpdateLoyaltySettingsUseCase;
import backend.loyalty.application.port.in.command.UpdateLoyaltySettingsCommand;
import backend.loyalty.application.port.out.LoyaltyPort;
import backend.loyalty.domain.model.LoyaltySettings;
import backend.loyalty.domain.service.LoyaltyPointsPolicy;
import backend.membership.application.port.in.GetEarnMultiplierUseCase;
import backend.membership.application.port.out.MembershipPort;
import backend.membership.domain.model.MembershipProfile;
import backend.membership.domain.service.MembershipTierPolicy;
import backend.order.application.port.out.OrderPort;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.ShopOrder;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class LoyaltyUseCaseService implements
        GetLoyaltySettingsUseCase,
        UpdateLoyaltySettingsUseCase,
        GetCustomerLoyaltyUseCase,
        AwardLoyaltyForOrderUseCase,
        RedeemLoyaltyPointsUseCase {

    private final LoyaltyPort loyaltyPort;
    private final OrderPort orderPort;
    private final GetEarnMultiplierUseCase getEarnMultiplierUseCase;
    private final MembershipPort membershipPort;

    public LoyaltyUseCaseService(
            LoyaltyPort loyaltyPort,
            OrderPort orderPort,
            GetEarnMultiplierUseCase getEarnMultiplierUseCase,
            MembershipPort membershipPort
    ) {
        this.loyaltyPort = loyaltyPort;
        this.orderPort = orderPort;
        this.getEarnMultiplierUseCase = getEarnMultiplierUseCase;
        this.membershipPort = membershipPort;
    }

    @Override
    public LoyaltySettings get() {
        return loyaltyPort.getSettings();
    }

    @Override
    @Transactional
    public LoyaltySettings update(UpdateLoyaltySettingsCommand command) {
        if (command.earnSpendVnd() < 1_000L) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Muc chi tieu cong diem phai >= 1000d");
        }
        if (command.earnPoints() < 1) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So diem cong moi moc phai >= 1");
        }
        if (command.redeemVndPerPoint() < 1L) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Gia tri quy doi diem phai >= 1d");
        }
        return loyaltyPort.saveSettings(new LoyaltySettings(
                command.earnSpendVnd(),
                command.earnPoints(),
                command.redeemVndPerPoint(),
                Instant.now()
        ));
    }

    @Override
    public CustomerLoyaltyView getForEmail(String email) {
        LoyaltySettings settings = loyaltyPort.getSettings();
        long points = loyaltyPort.findBalanceByEmail(email == null ? "" : email)
                .map(b -> b.points())
                .orElse(0L);
        long redeemable = LoyaltyPointsPolicy.maxRedeemDiscountVnd(settings, points, Long.MAX_VALUE / 4);
        MembershipProfile profile = membershipPort.findProfileByEmail(email == null ? "" : email).orElse(null);
        return new CustomerLoyaltyView(
                settings,
                points,
                redeemable,
                profile == null ? "STANDARD" : profile.tierCode(),
                profile == null ? "Đồng" : profile.tierLabel(),
                profile == null ? "STANDARD" : profile.badge(),
                profile != null && profile.vip(),
                profile == null || profile.earnMultiplier() == null ? BigDecimal.ONE : profile.earnMultiplier(),
                profile == null ? 0L : profile.lifetimeSpent()
        );
    }

    @Override
    @Transactional
    public long awardIfEligible(ShopOrder order) {
        if (order == null || order.id() == null) {
            return 0L;
        }
        String phone = order.customerPhone() == null ? "" : order.customerPhone().replaceAll("\\D", "");
        if (phone.isBlank() || loyaltyPort.findBalanceByPhone(phone).isEmpty()) {
            return 0L;
        }
        if (!orderPort.markLoyaltyAwarded(order.id())) {
            return 0L;
        }
        LoyaltySettings settings = loyaltyPort.getSettings();
        long basePoints = LoyaltyPointsPolicy.earnPoints(settings, order.total());
        if (basePoints < 1) {
            return 0L;
        }
        BigDecimal multiplier = getEarnMultiplierUseCase.multiplierForPhone(phone);
        long points = MembershipTierPolicy.applyMultiplier(basePoints, multiplier);
        if (points < 1) {
            return 0L;
        }
        loyaltyPort.creditByPhone(phone, points);
        return points;
    }

    @Override
    @Transactional
    public long backfillCompletedOrders(String phone) {
        String digits = normalizePhone(phone);
        if (digits.isBlank() || loyaltyPort.findBalanceByPhone(digits).isEmpty()) {
            return 0L;
        }
        long credited = 0L;
        for (ShopOrder order : orderPort.findByCustomerPhone(digits, List.of(OrderStatus.COMPLETED))) {
            if (order.id() == null) {
                continue;
            }
            // Guest completions may already be marked without a customer wallet; credit once at registration.
            orderPort.markLoyaltyAwarded(order.id());
            credited += creditCompletedOrder(order, digits);
        }
        return credited;
    }

    private long creditCompletedOrder(ShopOrder order, String phone) {
        LoyaltySettings settings = loyaltyPort.getSettings();
        long basePoints = LoyaltyPointsPolicy.earnPoints(settings, order.total());
        if (basePoints < 1) {
            return 0L;
        }
        BigDecimal multiplier = getEarnMultiplierUseCase.multiplierForPhone(phone);
        long points = MembershipTierPolicy.applyMultiplier(basePoints, multiplier);
        if (points < 1) {
            return 0L;
        }
        loyaltyPort.creditByPhone(phone, points);
        return points;
    }

    @Override
    @Transactional(readOnly = true)
    public long quoteRedeemByPhone(String phone, boolean usePoints, long payableAfterVoucher) {
        return computeRedeemDiscount(phone, usePoints, payableAfterVoucher, false);
    }

    @Override
    @Transactional
    public long redeemByPhone(String phone, boolean usePoints, long payableAfterVoucher) {
        return computeRedeemDiscount(phone, usePoints, payableAfterVoucher, true);
    }

    @Override
    @Transactional
    public void commitRedeemDiscount(String phone, long discountVnd) {
        if (discountVnd < 1) {
            return;
        }
        String digits = normalizePhone(phone);
        if (digits.isBlank()) {
            return;
        }
        LoyaltySettings settings = loyaltyPort.getSettings();
        long points = discountVnd / Math.max(1L, settings.redeemVndPerPoint());
        if (points < 1) {
            return;
        }
        if (!loyaltyPort.tryDebitByPhone(digits, points)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Khong du diem tich luy de xac nhan don");
        }
    }

    @Override
    @Transactional
    public void refundRedeemDiscount(String phone, long discountVnd) {
        if (discountVnd < 1) {
            return;
        }
        String digits = normalizePhone(phone);
        if (digits.isBlank()) {
            return;
        }
        LoyaltySettings settings = loyaltyPort.getSettings();
        long points = discountVnd / Math.max(1L, settings.redeemVndPerPoint());
        if (points < 1) {
            return;
        }
        loyaltyPort.creditByPhone(digits, points);
    }

    private long computeRedeemDiscount(String phone, boolean usePoints, long payableAfterVoucher, boolean debit) {
        if (!usePoints || payableAfterVoucher < 1) {
            return 0L;
        }
        String digits = normalizePhone(phone);
        if (digits.isBlank()) {
            return 0L;
        }
        var balance = loyaltyPort.findBalanceByPhone(digits).orElse(null);
        if (balance == null || balance.points() < 1) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Tai khoan khong du diem tich luy");
        }
        LoyaltySettings settings = loyaltyPort.getSettings();
        long maxDiscount = LoyaltyPointsPolicy.maxRedeemDiscountVnd(settings, balance.points(), payableAfterVoucher);
        if (maxDiscount < settings.redeemVndPerPoint()) {
            return 0L;
        }
        long points = maxDiscount / settings.redeemVndPerPoint();
        long discount = points * settings.redeemVndPerPoint();
        if (points < 1) {
            return 0L;
        }
        if (debit && !loyaltyPort.tryDebitByPhone(digits, points)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Khong du diem tich luy");
        }
        return discount;
    }

    private static String normalizePhone(String phone) {
        return phone == null ? "" : phone.replaceAll("\\D", "");
    }
}
