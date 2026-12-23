package backend.recommend.application.port.in.query;

import backend.catalog.domain.model.Product;

import java.util.List;

public interface GetCompatibleAccessoriesUseCase {
    List<Product> compatibleAccessories(String productSlug, int limit);
}
