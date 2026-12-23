package backend.catalog.application.port.in;

import backend.catalog.domain.model.Category;

public interface UpdateCategoryUseCase {
    Category update(Long id, String slug, String label);
}
