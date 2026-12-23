package backend.store.adapter.in.web;

import backend.store.adapter.in.web.dto.StoreResponse;
import backend.store.adapter.in.web.dto.UpsertStoreRequest;
import backend.store.application.port.in.CreateStoreUseCase;
import backend.store.application.port.in.DeleteStoreUseCase;
import backend.store.application.port.in.ListStoresUseCase;
import backend.store.application.port.in.UpdateStoreUseCase;
import backend.store.application.port.in.command.UpsertStoreCommand;
import backend.store.domain.model.Store;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/stores")
public class AdminStoreController {

    private final ListStoresUseCase listStoresUseCase;
    private final CreateStoreUseCase createStoreUseCase;
    private final UpdateStoreUseCase updateStoreUseCase;
    private final DeleteStoreUseCase deleteStoreUseCase;

    public AdminStoreController(
            ListStoresUseCase listStoresUseCase,
            CreateStoreUseCase createStoreUseCase,
            UpdateStoreUseCase updateStoreUseCase,
            DeleteStoreUseCase deleteStoreUseCase
    ) {
        this.listStoresUseCase = listStoresUseCase;
        this.createStoreUseCase = createStoreUseCase;
        this.updateStoreUseCase = updateStoreUseCase;
        this.deleteStoreUseCase = deleteStoreUseCase;
    }

    @GetMapping
    public List<StoreResponse> list() {
        return listStoresUseCase.listAll().stream().map(AdminStoreController::toResponse).toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public StoreResponse create(@RequestBody @Valid UpsertStoreRequest request) {
        return toResponse(createStoreUseCase.create(toCommand(request)));
    }

    @PutMapping("/{id}")
    public StoreResponse update(@PathVariable Long id, @RequestBody @Valid UpsertStoreRequest request) {
        return toResponse(updateStoreUseCase.update(id, toCommand(request)));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        deleteStoreUseCase.delete(id);
    }

    private static UpsertStoreCommand toCommand(UpsertStoreRequest request) {
        return new UpsertStoreCommand(
                request.getName(),
                request.getPhone(),
                request.getAddress(),
                request.getCity(),
                request.getDistrict(),
                Boolean.TRUE.equals(request.getActive())
        );
    }

    private static StoreResponse toResponse(Store store) {
        return StoreResponse.builder()
                .id(store.id())
                .name(store.name())
                .phone(store.phone())
                .address(store.address())
                .city(store.city())
                .district(store.district())
                .active(store.active())
                .createdAt(store.createdAt() == null ? null : store.createdAt().toString())
                .build();
    }
}
