package backend.config;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.catalog.adapter.out.persistence.repository.ProductJpaRepository;
import backend.inventory.application.port.out.InventoryPort;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Component
@Order(3)
public class InventorySeeder implements CommandLineRunner {

    private static final List<String[]> COLOR_POOL = List.of(
            new String[]{"#1A1A1A", "Đen"},
            new String[]{"#C0C0C0", "Bạc"},
            new String[]{"#4A90D9", "Xanh"}
    );

    private final InventoryPort inventoryPort;
    private final ProductJpaRepository productJpaRepository;

    public InventorySeeder(InventoryPort inventoryPort, ProductJpaRepository productJpaRepository) {
        this.inventoryPort = inventoryPort;
        this.productJpaRepository = productJpaRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        for (Long productId : inventoryPort.listProductIdsWithoutVariants()) {
            ProductEntity product = productJpaRepository.findById(productId).orElse(null);
            if (product == null) {
                continue;
            }
            String storage = resolveStorage(product);
            int colorCount = product.getCategory().getSlug().equals("accessory") ? 1 : 2;
            for (int i = 0; i < colorCount; i++) {
                String[] color = COLOR_POOL.get(i % COLOR_POOL.size());
                int stock = ThreadLocalRandom.current().nextInt(2, 25);
                long price = product.getPrice() + (i * 500_000L);
                inventoryPort.saveVariant(productId, storage, color[0], color[1], stock, price);
            }
        }
    }

    private static String resolveStorage(ProductEntity product) {
        return product.getSpecs().stream()
                .filter(spec -> spec.getLabel() != null && (spec.getLabel().contains("ROM") || spec.getLabel().contains("SSD")))
                .map(spec -> {
                    String value = spec.getValue() == null ? "" : spec.getValue();
                    int slash = value.lastIndexOf('/');
                    String capacity = slash >= 0 ? value.substring(slash + 1) : value;
                    var match = java.util.regex.Pattern.compile("(\\d+)\\s*(GB|TB)", java.util.regex.Pattern.CASE_INSENSITIVE)
                            .matcher(capacity);
                    if (match.find()) {
                        return match.group(1) + " " + match.group(2).toUpperCase();
                    }
                    return "128 GB";
                })
                .findFirst()
                .orElse("128 GB");
    }
}
