package backend.store.adapter.out.persistence;

import backend.auth.adapter.out.persistence.repository.SellerStaffJpaRepository;
import backend.store.adapter.out.persistence.entity.StoreEntity;
import backend.store.adapter.out.persistence.repository.StoreJpaRepository;
import backend.store.application.port.out.StorePort;
import backend.store.domain.model.Store;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Component
public class StorePersistenceAdapter implements StorePort {

    private final StoreJpaRepository storeJpaRepository;
    private final SellerStaffJpaRepository sellerStaffJpaRepository;

    public StorePersistenceAdapter(
            StoreJpaRepository storeJpaRepository,
            SellerStaffJpaRepository sellerStaffJpaRepository
    ) {
        this.storeJpaRepository = storeJpaRepository;
        this.sellerStaffJpaRepository = sellerStaffJpaRepository;
    }

    @Override
    public List<Store> findAll() {
        return storeJpaRepository.findAllByOrderByCreatedAtAsc().stream()
                .map(StorePersistenceAdapter::toDomain)
                .toList();
    }

    @Override
    public Optional<Store> findById(Long id) {
        return storeJpaRepository.findById(id).map(StorePersistenceAdapter::toDomain);
    }

    @Override
    public Store save(Store store) {
        StoreEntity entity = store.id() == null
                ? new StoreEntity()
                : storeJpaRepository.findById(store.id()).orElseGet(StoreEntity::new);
        entity.setName(store.name());
        entity.setPhone(store.phone() == null ? "" : store.phone());
        entity.setAddress(store.address());
        entity.setCity(store.city());
        entity.setDistrict(store.district());
        entity.setActive(store.active());
        if (entity.getCreatedAt() == null) {
            entity.setCreatedAt(store.createdAt() == null ? Instant.now() : store.createdAt());
        }
        return toDomain(storeJpaRepository.save(entity));
    }

    @Override
    public void deleteById(Long id) {
        storeJpaRepository.deleteById(id);
    }

    @Override
    public boolean existsByNameIgnoreCase(String name) {
        return storeJpaRepository.existsByNameIgnoreCase(name);
    }

    @Override
    public boolean existsByNameIgnoreCaseAndIdNot(String name, Long id) {
        return storeJpaRepository.existsByNameIgnoreCaseAndIdNot(name, id);
    }

    @Override
    public long countStaffAssigned(Long storeId) {
        return sellerStaffJpaRepository.countByStoreId(storeId);
    }

    private static Store toDomain(StoreEntity entity) {
        return new Store(
                entity.getId(),
                entity.getName(),
                entity.getPhone() == null ? "" : entity.getPhone(),
                entity.getAddress(),
                entity.getCity(),
                entity.getDistrict(),
                entity.isActive(),
                entity.getCreatedAt()
        );
    }
}
