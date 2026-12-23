package backend.store.application.port.in.command;

public record UpsertStoreCommand(
        String name,
        String phone,
        String address,
        String city,
        String district,
        boolean active
) {
}
