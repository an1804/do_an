package backend.store.application.port.in;

import backend.store.application.port.in.command.UpsertStoreCommand;
import backend.store.domain.model.Store;

public interface UpdateStoreUseCase {
    Store update(Long id, UpsertStoreCommand command);
}
