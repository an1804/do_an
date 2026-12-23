package backend.catalog.application.port.in.query;

import backend.catalog.domain.model.Product;

public interface GetPublicProductUseCase {
    Product getPublicBySlug(String slug);
}
