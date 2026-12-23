package backend.config;

import backend.store.application.port.out.StorePort;
import backend.store.domain.model.Store;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Component
@Order(6)
public class StoreSeeder implements CommandLineRunner {

    private static final String DEFAULT_NAME = "TechStore Cầu Giấy";

    private final StorePort storePort;

    public StoreSeeder(StorePort storePort) {
        this.storePort = storePort;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (storePort.existsByNameIgnoreCase(DEFAULT_NAME)) {
            return;
        }
        storePort.save(new Store(
                null,
                DEFAULT_NAME,
                "02473001866",
                "TechStore Cầu Giấy",
                "Hà Nội",
                "Cầu Giấy",
                true,
                Instant.now()
        ));
    }
}
