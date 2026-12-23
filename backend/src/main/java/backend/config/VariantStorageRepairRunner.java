package backend.config;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.catalog.adapter.out.persistence.entity.ProductSpecEntity;
import backend.catalog.adapter.out.persistence.repository.ProductJpaRepository;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Seeded phone/laptop/tablet SKUs historically stored RAM in {@code storage}.
 * Checkout now matches ROM/SSD, so existing rows are rewritten to the product capacity.
 */
@Component
@Order(4)
public class VariantStorageRepairRunner implements CommandLineRunner {

    private static final Pattern CAPACITY = Pattern.compile("(\\d+)\\s*(GB|TB)", Pattern.CASE_INSENSITIVE);

    private final ProductJpaRepository productJpaRepository;
    private final InventoryPort inventoryPort;

    public VariantStorageRepairRunner(ProductJpaRepository productJpaRepository, InventoryPort inventoryPort) {
        this.productJpaRepository = productJpaRepository;
        this.inventoryPort = inventoryPort;
    }

    @Override
    @Transactional
    public void run(String... args) {
        for (ProductEntity product : productJpaRepository.findAll()) {
            Capacity capacity = resolveCapacity(product);
            if (capacity.rom() == null) {
                continue;
            }
            var variants = inventoryPort.findByProductId(product.getId());
            long distinctStorages = variants.stream()
                    .map(ProductVariant::storage)
                    .filter(storage -> storage != null && !storage.isBlank())
                    .map(storage -> storage.trim().toLowerCase(Locale.ROOT))
                    .distinct()
                    .count();
            if (distinctStorages > 1) {
                continue;
            }
            for (ProductVariant variant : variants) {
                String storage = variant.storage() == null ? "" : variant.storage().trim();
                if (storage.equalsIgnoreCase(capacity.rom())) {
                    continue;
                }
                boolean looksLikeRam = capacity.ram() != null && storage.equalsIgnoreCase(capacity.ram());
                boolean missing = storage.isBlank();
                if (looksLikeRam || missing) {
                    inventoryPort.updateStorage(variant.id(), capacity.rom());
                }
            }
        }
    }

    private static Capacity resolveCapacity(ProductEntity product) {
        String ram = null;
        String rom = null;
        if (product.getSpecs() != null) {
            for (ProductSpecEntity spec : product.getSpecs()) {
                String label = spec.getLabel() == null ? "" : spec.getLabel();
                String value = spec.getValue() == null ? "" : spec.getValue();
                if (!(label.contains("ROM") || label.contains("SSD") || label.contains("RAM"))) {
                    continue;
                }
                Matcher matcher = CAPACITY.matcher(value);
                String first = null;
                String last = null;
                while (matcher.find()) {
                    String token = matcher.group(1) + " " + matcher.group(2).toUpperCase(Locale.ROOT);
                    if (first == null) {
                        first = token;
                    }
                    last = token;
                }
                if (value.contains("/") && first != null) {
                    ram = first;
                    int slash = value.indexOf('/');
                    Matcher romMatcher = CAPACITY.matcher(slash >= 0 ? value.substring(slash + 1) : value);
                    if (romMatcher.find()) {
                        rom = romMatcher.group(1) + " " + romMatcher.group(2).toUpperCase(Locale.ROOT);
                    } else if (last != null && !first.equals(last)) {
                        rom = last;
                    }
                } else if (last != null) {
                    rom = last;
                }
            }
        }
        if (rom == null && product.getName() != null) {
            Matcher matcher = CAPACITY.matcher(product.getName());
            String last = null;
            while (matcher.find()) {
                last = matcher.group(1) + " " + matcher.group(2).toUpperCase(Locale.ROOT);
            }
            rom = last;
        }
        return new Capacity(ram, rom);
    }

    private record Capacity(String ram, String rom) {
    }
}
