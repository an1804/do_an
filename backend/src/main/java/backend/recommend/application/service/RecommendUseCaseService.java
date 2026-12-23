package backend.recommend.application.service;

import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.recommend.application.port.in.query.GetCompatibleAccessoriesUseCase;
import backend.recommend.application.port.in.query.GetFrequentlyBoughtTogetherUseCase;
import backend.recommend.application.port.in.query.GetSimilarProductsUseCase;
import backend.recommend.application.port.out.CoPurchasePort;
import backend.recommend.domain.model.CoPurchaseScore;
import backend.recommend.domain.service.CompatibleAccessoryMatcher;
import backend.recommend.domain.service.CoPurchaseRanking;
import backend.recommend.domain.service.SimilarProductRanking;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class RecommendUseCaseService implements GetFrequentlyBoughtTogetherUseCase, GetCompatibleAccessoriesUseCase, GetSimilarProductsUseCase {

    private static final int DEFAULT_LIMIT = 8;
    private static final int MAX_LIMIT = 24;
    private static final int RAW_FETCH_MULTIPLIER = 3;

    private final CatalogPort catalogPort;
    private final CoPurchasePort coPurchasePort;

    public RecommendUseCaseService(CatalogPort catalogPort, CoPurchasePort coPurchasePort) {
        this.catalogPort = catalogPort;
        this.coPurchasePort = coPurchasePort;
    }

    @Override
    public List<Product> frequentlyBoughtTogether(String productSlug, int limit) {
        String slug = productSlug == null ? "" : productSlug.trim();
        if (slug.isEmpty()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug san pham khong hop le");
        }
        int safeLimit = limit < 1 ? DEFAULT_LIMIT : Math.min(limit, MAX_LIMIT);
        Product seed = catalogPort.loadPublicProductBySlug(slug)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        if (seed.id() == null) {
            return List.of();
        }

        int fetchLimit = Math.min(MAX_LIMIT * RAW_FETCH_MULTIPLIER, Math.max(safeLimit * RAW_FETCH_MULTIPLIER, safeLimit));
        List<CoPurchaseScore> ranked = CoPurchaseRanking.rank(
                seed.id(),
                coPurchasePort.findCoPurchaseScores(seed.id(), fetchLimit),
                fetchLimit
        );
        if (ranked.isEmpty()) {
            return List.of();
        }

        List<Long> ids = ranked.stream().map(CoPurchaseScore::productId).toList();
        Map<Long, Product> byId = catalogPort.loadPublicProductsByIds(ids).stream()
                .filter(Objects::nonNull)
                .filter(p -> p.id() != null)
                .collect(Collectors.toMap(Product::id, Function.identity(), (a, b) -> a));

        List<Product> result = new ArrayList<>();
        for (CoPurchaseScore score : ranked) {
            Product product = byId.get(score.productId());
            if (product != null) {
                result.add(product);
            }
            if (result.size() >= safeLimit) {
                break;
            }
        }
        return List.copyOf(result);
    }

    @Override
    public List<Product> compatibleAccessories(String productSlug, int limit) {
        String slug = productSlug == null ? "" : productSlug.trim();
        if (slug.isEmpty()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug san pham khong hop le");
        }
        int safeLimit = limit < 1 ? DEFAULT_LIMIT : Math.min(limit, MAX_LIMIT);
        Product seed = catalogPort.loadPublicProductBySlug(slug)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        List<Product> accessories = catalogPort.loadPublicProducts("accessory", null);
        return CompatibleAccessoryMatcher.match(seed, accessories, safeLimit);
    }

    @Override
    public List<Product> similarProducts(String productSlug, int limit) {
        String slug = productSlug == null ? "" : productSlug.trim();
        if (slug.isEmpty()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug san pham khong hop le");
        }
        int safeLimit = limit < 1 ? DEFAULT_LIMIT : Math.min(limit, MAX_LIMIT);
        Product seed = catalogPort.loadPublicProductBySlug(slug)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        List<Product> sameCategory = catalogPort.loadPublicProducts(seed.category(), null);
        return SimilarProductRanking.rank(seed, sameCategory, safeLimit);
    }
}
