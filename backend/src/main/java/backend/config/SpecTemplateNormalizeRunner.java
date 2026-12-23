package backend.config;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import backend.catalog.adapter.out.persistence.entity.ProductSpecEntity;
import backend.catalog.adapter.out.persistence.repository.ProductJpaRepository;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Align catalog specs with the storefront template: canonical labels, then fill
 * missing customer-facing fields. Existing non-empty values stay unless they are
 * a known alias or a misfiled charging string in Pin.
 */
@Component
@Order(5)
public class SpecTemplateNormalizeRunner implements CommandLineRunner {

    private final ProductJpaRepository productJpaRepository;
    private final ObjectMapper objectMapper;

    public SpecTemplateNormalizeRunner(ProductJpaRepository productJpaRepository, ObjectMapper objectMapper) {
        this.productJpaRepository = productJpaRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        Map<String, List<SpecFill>> fills = loadFills();
        for (ProductEntity product : productJpaRepository.findAll()) {
            if (product.getCategory() == null) {
                continue;
            }
            normalize(product, fills.getOrDefault(product.getSlug(), List.of()));
        }
    }

    private void normalize(ProductEntity product, List<SpecFill> fills) {
        String category = product.getCategory().getSlug();
        Map<String, ProductSpecEntity> byLabel = new LinkedHashMap<>();
        List<ProductSpecEntity> extras = new ArrayList<>();

        for (ProductSpecEntity spec : product.getSpecs()) {
            String canonical = canonicalLabel(category, spec.getLabel());
            spec.setLabel(canonical);
            String key = canonical.toLowerCase(Locale.ROOT);
            if (byLabel.containsKey(key)) {
                extras.add(spec);
                continue;
            }
            byLabel.put(key, spec);
        }
        product.getSpecs().removeAll(extras);

        if ("laptop".equals(category)) {
            copyIfMissing(product, byLabel, "Chip", "CPU");
        }
        if ("phone".equals(category) || "laptop".equals(category) || "tablet".equals(category) || "smartwatch".equals(category)) {
            ensureModelCode(product, byLabel);
        }

        ProductSpecEntity pin = byLabel.get("pin");
        if (pin != null && looksLikeCharging(pin.getValue()) && fills.stream().anyMatch(fill -> "Pin".equals(fill.label()))) {
            pin.setValue(fills.stream().filter(fill -> "Pin".equals(fill.label())).findFirst().orElseThrow().value());
        }

        for (SpecFill fill : fills) {
            if (fill.label() == null || fill.value() == null || fill.value().isBlank()) {
                continue;
            }
            String key = fill.label().trim().toLowerCase(Locale.ROOT);
            ProductSpecEntity current = byLabel.get(key);
            if (current == null) {
                ProductSpecEntity created = newSpec(product, fill.label().trim(), fill.value().trim());
                product.getSpecs().add(created);
                byLabel.put(key, created);
            }
        }

        if ("phone".equals(category) || "tablet".equals(category)) {
            ensureBatteryCapacity(product, byLabel);
        }

        int order = 0;
        for (ProductSpecEntity spec : product.getSpecs()) {
            spec.setSortOrder(order++);
        }
    }

    private void copyIfMissing(
            ProductEntity product,
            Map<String, ProductSpecEntity> byLabel,
            String fromLabel,
            String toLabel
    ) {
        if (byLabel.containsKey(toLabel.toLowerCase(Locale.ROOT))) {
            return;
        }
        ProductSpecEntity source = byLabel.get(fromLabel.toLowerCase(Locale.ROOT));
        if (source == null || source.getValue() == null || source.getValue().isBlank()) {
            return;
        }
        ProductSpecEntity created = newSpec(product, toLabel, source.getValue());
        product.getSpecs().add(created);
        byLabel.put(toLabel.toLowerCase(Locale.ROOT), created);
    }

    private void ensureBatteryCapacity(ProductEntity product, Map<String, ProductSpecEntity> byLabel) {
        if (byLabel.containsKey("dung lượng pin")) {
            return;
        }
        ProductSpecEntity pin = byLabel.get("pin");
        if (pin == null || pin.getValue() == null) {
            return;
        }
        Matcher match = Pattern.compile("(\\d+)\\s*mAh", Pattern.CASE_INSENSITIVE).matcher(pin.getValue());
        if (!match.find()) {
            return;
        }
        ProductSpecEntity created = newSpec(product, "Dung lượng pin", match.group(1) + " mAh");
        product.getSpecs().add(created);
        byLabel.put("dung lượng pin", created);
    }

    private void ensureModelCode(ProductEntity product, Map<String, ProductSpecEntity> byLabel) {
        if (byLabel.containsKey("mã model")) {
            return;
        }
        String slug = product.getSlug() == null ? "" : product.getSlug().replaceAll("(?i)-?\\d+(gb|tb)$", "");
        if (slug.isBlank()) {
            return;
        }
        ProductSpecEntity created = newSpec(product, "Mã model", slug);
        product.getSpecs().add(created);
        byLabel.put("mã model", created);
    }

    private ProductSpecEntity newSpec(ProductEntity product, String label, String value) {
        ProductSpecEntity spec = new ProductSpecEntity();
        spec.setProduct(product);
        spec.setLabel(label);
        spec.setValue(value.length() > 255 ? value.substring(0, 255) : value);
        spec.setSortOrder(product.getSpecs().size());
        return spec;
    }

    private boolean looksLikeCharging(String value) {
        if (value == null) {
            return false;
        }
        String lower = value.toLowerCase(Locale.ROOT);
        return lower.contains("sạc") || lower.contains("usb-c") || lower.contains("magsafe");
    }

    private String canonicalLabel(String category, String label) {
        if (label == null) {
            return "";
        }
        String trimmed = label.trim();
        String lower = trimmed.toLowerCase(Locale.ROOT);
        if (("phone".equals(category) || "tablet".equals(category)) && "camera".equals(lower)) {
            return "Camera sau";
        }
        if ("cổng".equals(lower) && !"accessory".equals(category)) {
            return "Cổng kết nối";
        }
        if ("cpu".equals(lower) && ("phone".equals(category) || "tablet".equals(category))) {
            return "Chip";
        }
        return trimmed;
    }

    private Map<String, List<SpecFill>> loadFills() throws Exception {
        ClassPathResource resource = new ClassPathResource("spec-normalize.json");
        if (!resource.exists()) {
            return Map.of();
        }
        try (InputStream input = resource.getInputStream()) {
            return objectMapper.readValue(input, new TypeReference<>() {});
        }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record SpecFill(String label, String value) {
    }
}
