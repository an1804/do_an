package backend.store.adapter.out.persistence.repository;

import backend.store.adapter.out.persistence.entity.StoreEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StoreJpaRepository extends JpaRepository<StoreEntity, Long> {
    List<StoreEntity> findAllByOrderByCreatedAtAsc();

    boolean existsByNameIgnoreCase(String name);

    boolean existsByNameIgnoreCaseAndIdNot(String name, Long id);
}
