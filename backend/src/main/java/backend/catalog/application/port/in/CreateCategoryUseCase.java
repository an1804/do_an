package backend.catalog.application.port.in;

import backend.catalog.domain.model.Category;

public interface CreateCategoryUseCase {
    Category create(String slug, String label);
}
