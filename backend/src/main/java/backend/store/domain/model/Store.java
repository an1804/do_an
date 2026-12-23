package backend.store.domain.model;

import java.time.Instant;

public record Store(
        Long id,
        String name,
        String phone,
        String address,
        String city,
        String district,
        boolean active,
        Instant createdAt
) {
}
