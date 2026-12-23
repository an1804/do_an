package backend.loyalty.adapter.out.persistence;

import backend.auth.adapter.out.persistence.repository.CustomerJpaRepository;
import backend.loyalty.adapter.out.persistence.entity.LoyaltySettingsEntity;
import backend.loyalty.adapter.out.persistence.repository.LoyaltySettingsJpaRepository;
import backend.loyalty.application.port.out.LoyaltyPort;
import backend.loyalty.domain.model.LoyaltyBalance;
import backend.loyalty.domain.model.LoyaltySettings;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Optional;

@Component
public class LoyaltyPersistenceAdapter implements LoyaltyPort {

    private static final short SETTINGS_ID = 1;

    private final LoyaltySettingsJpaRepository settingsJpaRepository;
    private final CustomerJpaRepository customerJpaRepository;

    public LoyaltyPersistenceAdapter(
            LoyaltySettingsJpaRepository settingsJpaRepository,
            CustomerJpaRepository customerJpaRepository
    ) {
        this.settingsJpaRepository = settingsJpaRepository;
        this.customerJpaRepository = customerJpaRepository;
    }

    @Override
    public LoyaltySettings getSettings() {
        return toDomain(settingsJpaRepository.findById(SETTINGS_ID).orElseGet(this::createDefault));
    }

    @Override
    @Transactional
    public LoyaltySettings saveSettings(LoyaltySettings settings) {
        LoyaltySettingsEntity entity = settingsJpaRepository.findById(SETTINGS_ID).orElseGet(LoyaltySettingsEntity::new);
        entity.setId(SETTINGS_ID);
        entity.setEarnSpendVnd(settings.earnSpendVnd());
        entity.setEarnPoints(settings.earnPoints());
        entity.setRedeemVndPerPoint(settings.redeemVndPerPoint());
        entity.setUpdatedAt(settings.updatedAt() == null ? Instant.now() : settings.updatedAt());
        return toDomain(settingsJpaRepository.save(entity));
    }

    @Override
    public Optional<LoyaltyBalance> findBalanceByEmail(String email) {
        if (email == null || email.isBlank()) {
            return Optional.empty();
        }
        return customerJpaRepository.findByAccountEmailIgnoreCaseWithAccount(email.trim())
                .map(c -> new LoyaltyBalance(
                        c.getPhone(),
                        c.getAccount().getEmail(),
                        c.getAccount().getFullName(),
                        c.getLoyaltyPoints()
                ));
    }

    @Override
    public Optional<LoyaltyBalance> findBalanceByPhone(String phone) {
        if (phone == null || phone.isBlank()) {
            return Optional.empty();
        }
        return customerJpaRepository.findByPhoneWithAccount(phone)
                .map(c -> new LoyaltyBalance(
                        c.getPhone(),
                        c.getAccount().getEmail(),
                        c.getAccount().getFullName(),
                        c.getLoyaltyPoints()
                ));
    }

    @Override
    @Transactional
    public void creditByPhone(String phone, long points) {
        if (phone == null || phone.isBlank() || points < 1) {
            return;
        }
        customerJpaRepository.creditPoints(phone, points);
    }

    @Override
    @Transactional
    public boolean tryDebitByPhone(String phone, long points) {
        if (phone == null || phone.isBlank() || points < 1) {
            return false;
        }
        return customerJpaRepository.tryDebitPoints(phone, points) > 0;
    }

    private LoyaltySettingsEntity createDefault() {
        LoyaltySettingsEntity entity = new LoyaltySettingsEntity();
        entity.setId(SETTINGS_ID);
        entity.setEarnSpendVnd(100_000L);
        entity.setEarnPoints(1);
        entity.setRedeemVndPerPoint(1_000L);
        entity.setUpdatedAt(Instant.now());
        return settingsJpaRepository.save(entity);
    }

    private static LoyaltySettings toDomain(LoyaltySettingsEntity entity) {
        return new LoyaltySettings(
                entity.getEarnSpendVnd(),
                entity.getEarnPoints(),
                entity.getRedeemVndPerPoint(),
                entity.getUpdatedAt()
        );
    }
}
