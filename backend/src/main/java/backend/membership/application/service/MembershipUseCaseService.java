package backend.membership.application.service;

import backend.membership.application.port.in.GetEarnMultiplierUseCase;
import backend.membership.application.port.in.ListMembershipProfilesUseCase;
import backend.membership.application.port.in.ListMembershipTiersUseCase;
import backend.membership.application.port.in.LookupMembershipByPhoneUseCase;
import backend.membership.application.port.in.RefreshMembershipForOrderUseCase;
import backend.membership.application.port.in.SetManualMembershipTierUseCase;
import backend.membership.application.port.in.UpdateMembershipTierUseCase;
import backend.membership.application.port.out.MembershipPort;
import backend.membership.domain.model.MembershipProfile;
import backend.membership.domain.model.MembershipTier;
import backend.membership.domain.service.MembershipTierPolicy;
import backend.order.application.port.out.OrderPort;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.ShopOrder;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class MembershipUseCaseService implements
        ListMembershipTiersUseCase,
        UpdateMembershipTierUseCase,
        LookupMembershipByPhoneUseCase,
        ListMembershipProfilesUseCase,
        SetManualMembershipTierUseCase,
        RefreshMembershipForOrderUseCase,
        GetEarnMultiplierUseCase {

    private final MembershipPort membershipPort;
    private final OrderPort orderPort;

    public MembershipUseCaseService(MembershipPort membershipPort, OrderPort orderPort) {
        this.membershipPort = membershipPort;
        this.orderPort = orderPort;
    }

    @Override
    public List<MembershipTier> list() {
        return membershipPort.listTiers();
    }

    @Override
    @Transactional
    public MembershipTier update(
            Long id,
            String label,
            long minLifetimeSpent,
            BigDecimal earnMultiplier,
            int sortOrder,
            String badge,
            boolean active
    ) {
        MembershipTier existing = membershipPort.listTiers().stream()
                .filter(t -> id != null && id.equals(t.id()))
                .findFirst()
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay hang thanh vien"));
        if (label == null || label.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ten hang bat buoc");
        }
        if (minLifetimeSpent < 0) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Nguong chi tieu khong hop le");
        }
        if (earnMultiplier == null || earnMultiplier.signum() <= 0) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "He so tich diem phai > 0");
        }
        String normalizedBadge = badge == null || badge.isBlank() ? existing.badge() : badge.trim().toUpperCase(Locale.ROOT);
        return membershipPort.saveTier(new MembershipTier(
                existing.id(),
                existing.code(),
                label.trim(),
                minLifetimeSpent,
                earnMultiplier,
                sortOrder,
                normalizedBadge,
                active
        ));
    }

    @Override
    public Optional<MembershipProfile> lookup(String phone) {
        String digits = phone == null ? "" : phone.replaceAll("\\D", "");
        if (digits.length() < 9) {
            return Optional.empty();
        }
        return membershipPort.findProfileByPhone(digits);
    }

    @Override
    public List<MembershipProfile> list(boolean vipOnly) {
        return membershipPort.listProfiles(vipOnly);
    }

    @Override
    @Transactional
    public MembershipProfile set(Long accountId, String tierCode, boolean locked) {
        if (accountId == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "accountId bat buoc");
        }
        MembershipProfile current = membershipPort.findProfileByAccountId(accountId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay khach hang"));
        MembershipTier tier = membershipPort.findTierByCode(tierCode)
                .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "Ma hang khong hop le"));
        membershipPort.updateCustomerMembership(accountId, tier.code(), current.lifetimeSpent(), locked);
        return membershipPort.findProfileByAccountId(accountId).orElseThrow();
    }

    @Override
    @Transactional
    public void refreshIfEligible(ShopOrder order) {
        if (order == null || order.status() != OrderStatus.COMPLETED) {
            return;
        }
        String digits = order.customerPhone() == null ? "" : order.customerPhone().replaceAll("\\D", "");
        if (digits.isBlank()) {
            return;
        }
        MembershipProfile profile = membershipPort.findProfileByPhone(digits).orElse(null);
        if (profile == null) {
            return;
        }
        long spent = orderPort.sumCompletedTotalByPhone(digits);
        if (profile.tierManualLocked()) {
            membershipPort.updateCustomerMembership(profile.accountId(), profile.tierCode(), spent, true);
            return;
        }
        MembershipTier resolved = MembershipTierPolicy.resolve(membershipPort.listTiers(), spent);
        membershipPort.updateCustomerMembership(profile.accountId(), resolved.code(), spent, false);
    }

    @Override
    public BigDecimal multiplierForPhone(String phone) {
        return lookup(phone)
                .map(MembershipProfile::earnMultiplier)
                .filter(m -> m != null && m.signum() > 0)
                .orElse(BigDecimal.ONE);
    }
}
