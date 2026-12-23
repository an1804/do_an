package backend.membership.adapter.out.persistence;

import backend.auth.adapter.out.persistence.entity.CustomerEntity;
import backend.auth.adapter.out.persistence.repository.CustomerJpaRepository;
import backend.membership.adapter.out.persistence.entity.MembershipTierEntity;
import backend.membership.adapter.out.persistence.repository.MembershipTierJpaRepository;
import backend.membership.application.port.out.MembershipPort;
import backend.membership.domain.model.MembershipProfile;
import backend.membership.domain.model.MembershipTier;
import backend.membership.domain.service.MembershipTierPolicy;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class MembershipPersistenceAdapter implements MembershipPort {

    private final MembershipTierJpaRepository tierJpaRepository;
    private final CustomerJpaRepository customerJpaRepository;

    public MembershipPersistenceAdapter(
            MembershipTierJpaRepository tierJpaRepository,
            CustomerJpaRepository customerJpaRepository
    ) {
        this.tierJpaRepository = tierJpaRepository;
        this.customerJpaRepository = customerJpaRepository;
    }

    @Override
    public List<MembershipTier> listTiers() {
        return tierJpaRepository.findAllByOrderBySortOrderAsc().stream()
                .map(this::toTier)
                .toList();
    }

    @Override
    public Optional<MembershipTier> findTierByCode(String code) {
        if (code == null || code.isBlank()) {
            return Optional.empty();
        }
        return tierJpaRepository.findByCodeIgnoreCase(code.trim()).map(this::toTier);
    }

    @Override
    @Transactional
    public MembershipTier saveTier(MembershipTier tier) {
        MembershipTierEntity entity = tier.id() == null
                ? new MembershipTierEntity()
                : tierJpaRepository.findById(tier.id()).orElseGet(MembershipTierEntity::new);
        entity.setCode(tier.code().trim().toUpperCase(Locale.ROOT));
        entity.setLabel(tier.label().trim());
        entity.setMinLifetimeSpent(Math.max(0L, tier.minLifetimeSpent()));
        entity.setEarnMultiplier(tier.earnMultiplier() == null || tier.earnMultiplier().signum() <= 0
                ? BigDecimal.ONE
                : tier.earnMultiplier());
        entity.setSortOrder(tier.sortOrder());
        entity.setBadge(tier.badge() == null || tier.badge().isBlank() ? "STANDARD" : tier.badge().trim().toUpperCase(Locale.ROOT));
        entity.setActive(tier.active());
        return toTier(tierJpaRepository.save(entity));
    }

    @Override
    public Optional<MembershipProfile> findProfileByPhone(String phone) {
        String digits = normalizePhone(phone);
        if (digits.isBlank()) {
            return Optional.empty();
        }
        return customerJpaRepository.findByPhoneWithAccount(digits).map(this::toProfile);
    }

    @Override
    public Optional<MembershipProfile> findProfileByEmail(String email) {
        if (email == null || email.isBlank()) {
            return Optional.empty();
        }
        return customerJpaRepository.findByAccountEmailIgnoreCaseWithAccount(email.trim()).map(this::toProfile);
    }

    @Override
    public Optional<MembershipProfile> findProfileByAccountId(Long accountId) {
        if (accountId == null) {
            return Optional.empty();
        }
        return customerJpaRepository.findByAccount_IdWithAccount(accountId).map(this::toProfile);
    }

    @Override
    public List<MembershipProfile> listProfiles(boolean vipOnly) {
        Map<String, MembershipTier> byCode = listTiers().stream()
                .collect(Collectors.toMap(
                        t -> t.code().toUpperCase(Locale.ROOT),
                        Function.identity(),
                        (a, b) -> a
                ));
        return customerJpaRepository.findAllByAccountRole(backend.auth.domain.model.Role.CUSTOMER).stream()
                .map(c -> toProfile(c, byCode))
                .filter(p -> !vipOnly || p.vip())
                .sorted(Comparator
                        .comparing((MembershipProfile p) -> p.vip() ? 0 : 1)
                        .thenComparing(MembershipProfile::lifetimeSpent, Comparator.reverseOrder()))
                .toList();
    }

    @Override
    @Transactional
    public void updateCustomerMembership(Long accountId, String tierCode, long lifetimeSpent, boolean manualLocked) {
        if (accountId == null) {
            return;
        }
        customerJpaRepository.findByAccount_IdWithAccount(accountId).ifPresent(customer -> {
            customer.setMembershipTierCode(
                    tierCode == null || tierCode.isBlank() ? "STANDARD" : tierCode.trim().toUpperCase(Locale.ROOT)
            );
            customer.setLifetimeSpent(Math.max(0L, lifetimeSpent));
            customer.setTierManualLocked(manualLocked);
            customerJpaRepository.save(customer);
        });
    }

    private MembershipProfile toProfile(CustomerEntity customer) {
        Map<String, MembershipTier> byCode = listTiers().stream()
                .collect(Collectors.toMap(
                        t -> t.code().toUpperCase(Locale.ROOT),
                        Function.identity(),
                        (a, b) -> a
                ));
        return toProfile(customer, byCode);
    }

    private MembershipProfile toProfile(CustomerEntity customer, Map<String, MembershipTier> byCode) {
        String code = customer.getMembershipTierCode() == null ? "STANDARD" : customer.getMembershipTierCode();
        MembershipTier tier = byCode.getOrDefault(code.toUpperCase(Locale.ROOT), MembershipTierPolicy.defaultStandard());
        return new MembershipProfile(
                customer.getAccount().getId(),
                customer.getAccount().getFullName(),
                customer.getAccount().getEmail(),
                customer.getPhone() == null ? "" : customer.getPhone(),
                tier.code(),
                tier.label(),
                tier.badge(),
                customer.getLifetimeSpent(),
                customer.isTierManualLocked(),
                tier.earnMultiplier()
        );
    }

    private MembershipTier toTier(MembershipTierEntity entity) {
        return new MembershipTier(
                entity.getId(),
                entity.getCode(),
                entity.getLabel(),
                entity.getMinLifetimeSpent(),
                entity.getEarnMultiplier(),
                entity.getSortOrder(),
                entity.getBadge(),
                entity.isActive()
        );
    }

    private static String normalizePhone(String phone) {
        if (phone == null) {
            return "";
        }
        return phone.replaceAll("\\D", "");
    }
}
