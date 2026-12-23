package backend.store.application.port.in;

import backend.store.application.port.in.command.UpsertStoreCommand;
import backend.store.domain.model.Store;

public interface CreateStoreUseCase {
    Store create(UpsertStoreCommand command);
}
