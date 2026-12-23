package backend.config;

import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.flashsale.application.port.in.command.UpsertFlashSaleSlotCommand;
import backend.flashsale.application.port.in.ManageFlashSaleUseCase;
import backend.flashsale.application.port.out.FlashSalePort;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.List;

@Component
@Order(25)
public class FlashSaleSeeder implements CommandLineRunner {

    private static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final int[] HOURS = {9, 12, 15, 18};

    private final FlashSalePort flashSalePort;
    private final ManageFlashSaleUseCase manageFlashSaleUseCase;
    private final CatalogPort catalogPort;

    public FlashSaleSeeder(
            FlashSalePort flashSalePort,
            ManageFlashSaleUseCase manageFlashSaleUseCase,
            CatalogPort catalogPort
    ) {
        this.flashSalePort = flashSalePort;
        this.manageFlashSaleUseCase = manageFlashSaleUseCase;
        this.catalogPort = catalogPort;
    }

    @Override
    public void run(String... args) {
        if (!flashSalePort.findAll().isEmpty()) {
            return;
        }
        List<Product> catalog = catalogPort.loadPublicProducts(null, null);
        if (catalog.isEmpty()) {
            return;
        }
        List<Product> picks = catalog.stream()
                .filter(p -> p.originalPrice() != null && p.originalPrice() > p.price())
                .limit(8)
                .toList();
        if (picks.isEmpty()) {
            picks = catalog.stream().limit(6).toList();
        }

        LocalDate today = LocalDate.now(ZONE);
        for (int i = 0; i < HOURS.length; i++) {
            int startHour = HOURS[i];
            int endHour = i + 1 < HOURS.length ? HOURS[i + 1] : 21;
            ZonedDateTime start = today.atTime(LocalTime.of(startHour, 0)).atZone(ZONE);
            ZonedDateTime end = today.atTime(LocalTime.of(endHour, 0)).atZone(ZONE);
            List<UpsertFlashSaleSlotCommand.FlashSaleItemInput> items = new ArrayList<>();
            int idx = 0;
            for (Product product : picks) {
                long flash = Math.max(1_000L, Math.round(product.price() * (0.82 + (i * 0.02))));
                items.add(new UpsertFlashSaleSlotCommand.FlashSaleItemInput(product.id(), flash, idx++, 10));
            }
            manageFlashSaleUseCase.create(new UpsertFlashSaleSlotCommand(
                    "Flash " + String.format("%02d:00", startHour),
                    start.toInstant(),
                    end.toInstant(),
                    true,
                    items
            ));
        }
    }
}
