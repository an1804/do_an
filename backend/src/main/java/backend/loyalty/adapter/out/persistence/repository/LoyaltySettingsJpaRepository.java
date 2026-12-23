package backend.loyalty.adapter.out.persistence.repository;

import backend.loyalty.adapter.out.persistence.entity.LoyaltySettingsEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoyaltySettingsJpaRepository extends JpaRepository<LoyaltySettingsEntity, Short> {
}
