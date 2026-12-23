package backend.store.application.port.out;

import backend.store.domain.model.Store;

import java.util.List;
import java.util.Optional;

public interface StorePort {
    List<Store> findAll();

    Optional<Store> findById(Long id);

    Store save(Store store);

    void deleteById(Long id);

    boolean existsByNameIgnoreCase(String name);

    boolean existsByNameIgnoreCaseAndIdNot(String name, Long id);

    long countStaffAssigned(Long storeId);
}
