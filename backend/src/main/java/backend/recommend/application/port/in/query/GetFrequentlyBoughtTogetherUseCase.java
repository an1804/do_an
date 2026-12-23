package backend.recommend.application.port.in.query;

import backend.catalog.domain.model.Product;

import java.util.List;

public interface GetFrequentlyBoughtTogetherUseCase {
    List<Product> frequentlyBoughtTogether(String productSlug, int limit);
}
