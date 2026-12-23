package backend.recommend.application.port.in.query;

import backend.catalog.domain.model.Product;

import java.util.List;

public interface GetSimilarProductsUseCase {
    List<Product> similarProducts(String productSlug, int limit);
}
