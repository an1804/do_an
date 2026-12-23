package backend.store.application.service;

import backend.shared.exception.CatalogException;
import backend.store.application.port.in.CreateStoreUseCase;
import backend.store.application.port.in.DeleteStoreUseCase;
import backend.store.application.port.in.ListStoresUseCase;
import backend.store.application.port.in.UpdateStoreUseCase;
import backend.store.application.port.in.command.UpsertStoreCommand;
import backend.store.application.port.out.StorePort;
import backend.store.domain.model.Store;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class StoreUseCaseService implements
        ListStoresUseCase,
        CreateStoreUseCase,
        UpdateStoreUseCase,
        DeleteStoreUseCase {

    private final StorePort storePort;

    public StoreUseCaseService(StorePort storePort) {
        this.storePort = storePort;
    }

    @Override
    public List<Store> listAll() {
        return storePort.findAll();
    }

    @Override
    @Transactional
    public Store create(UpsertStoreCommand command) {
        Store draft = toDomain(null, command, Instant.now());
        if (storePort.existsByNameIgnoreCase(draft.name())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ten cua hang da ton tai");
        }
        return storePort.save(draft);
    }

    @Override
    @Transactional
    public Store update(Long id, UpsertStoreCommand command) {
        Store existing = storePort.findById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay cua hang"));
        Store draft = toDomain(id, command, existing.createdAt());
        if (storePort.existsByNameIgnoreCaseAndIdNot(draft.name(), id)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ten cua hang da ton tai");
        }
        return storePort.save(draft);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        storePort.findById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay cua hang"));
        if (storePort.countStaffAssigned(id) > 0) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Khong the xoa cua hang dang co nhan vien");
        }
        storePort.deleteById(id);
    }

    private static Store toDomain(Long id, UpsertStoreCommand command, Instant createdAt) {
        return new Store(
                id,
                required(command.name(), "Ten cua hang khong duoc de trong").trim(),
                command.phone() == null ? "" : command.phone().trim(),
                required(command.address(), "Dia chi khong duoc de trong").trim(),
                required(command.city(), "Tinh/thanh khong duoc de trong").trim(),
                required(command.district(), "Quan/huyen khong duoc de trong").trim(),
                command.active(),
                createdAt == null ? Instant.now() : createdAt
        );
    }

    private static String required(String value, String message) {
        if (value == null || value.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, message);
        }
        return value;
    }
}
