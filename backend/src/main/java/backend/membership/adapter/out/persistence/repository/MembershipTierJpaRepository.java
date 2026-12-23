package backend.membership.adapter.out.persistence.repository;

import backend.membership.adapter.out.persistence.entity.MembershipTierEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MembershipTierJpaRepository extends JpaRepository<MembershipTierEntity, Long> {
    Optional<MembershipTierEntity> findByCodeIgnoreCase(String code);

    List<MembershipTierEntity> findAllByOrderBySortOrderAsc();
}
