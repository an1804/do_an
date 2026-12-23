package backend.store.application.port.in;

import backend.store.domain.model.Store;

import java.util.List;

public interface ListStoresUseCase {
    List<Store> listAll();
}
