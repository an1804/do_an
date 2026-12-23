package backend.inventory.application.service;

import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.flashsale.application.port.in.ResolveLiveFlashPriceUseCase;
import backend.inventory.application.port.in.query.ListPublicProductVariantsUseCase;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(readOnly = true)
public class PublicInventoryQueryService implements ListPublicProductVariantsUseCase {

    private final CatalogPort catalogPort;
    private final InventoryPort inventoryPort;
    private final ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase;

    public PublicInventoryQueryService(
            CatalogPort catalogPort,
            InventoryPort inventoryPort,
            ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase
    ) {
        this.catalogPort = catalogPort;
        this.inventoryPort = inventoryPort;
        this.resolveLiveFlashPriceUseCase = resolveLiveFlashPriceUseCase;
    }

    @Override
    public List<PublicProductVariant> listBySlug(String slug) {
        if (slug == null || slug.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug khong duoc de trong");
        }
        Product product = catalogPort.loadPublicProductBySlug(slug.trim())
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        return listForProduct(product);
    }

    @Override
    public List<PublicProductVariant> listByProductId(Long productId) {
        if (productId == null) {
            return List.of();
        }
        Product product = catalogPort.loadProductById(productId).orElse(null);
        if (product == null) {
            return List.of();
        }
        return listForProduct(product);
    }

    @Override
    public Map<Long, List<PublicProductVariant>> listByProductIds(List<Long> productIds) {
        if (productIds == null || productIds.isEmpty()) {
            return Map.of();
        }
        List<Product> products = new ArrayList<>();
        for (Long productId : productIds) {
            catalogPort.loadProductById(productId).ifPresent(products::add);
        }
        return listForProducts(products);
    }

    @Override
    public Map<Long, List<PublicProductVariant>> listForProducts(List<Product> products) {
        Map<Long, List<PublicProductVariant>> grouped = new LinkedHashMap<>();
        if (products == null || products.isEmpty()) {
            return grouped;
        }
        Map<Long, Product> byId = new LinkedHashMap<>();
        List<Long> ids = new ArrayList<>();
        for (Product product : products) {
            if (product == null || product.id() == null) {
                continue;
            }
            byId.put(product.id(), product);
            ids.add(product.id());
            grouped.put(product.id(), new ArrayList<>());
        }
        Map<Long, Long> flashByProduct = new LinkedHashMap<>();
        for (ProductVariant variant : inventoryPort.findByProductIds(ids)) {
            Product product = byId.get(variant.productId());
            if (product == null) {
                continue;
            }
            Long flash = flashByProduct.computeIfAbsent(
                    product.id(),
                    id -> resolveLiveFlashPriceUseCase.priceForProduct(id).orElse(null)
            );
            grouped.get(product.id()).add(PublicProductVariant.from(variant, effectivePrice(product, variant, flash)));
        }
        return grouped;
    }

    private List<PublicProductVariant> listForProduct(Product product) {
        Long flash = resolveLiveFlashPriceUseCase.priceForProduct(product.id()).orElse(null);
        return inventoryPort.findByProductId(product.id()).stream()
                .map(variant -> PublicProductVariant.from(variant, effectivePrice(product, variant, flash)))
                .toList();
    }

    private static long effectivePrice(Product product, ProductVariant variant, Long flash) {
        if (flash != null && flash > 0) {
            return flash;
        }
        return variant.unitPrice() > 0 ? variant.unitPrice() : product.price();
    }
}
