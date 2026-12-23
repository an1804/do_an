package backend.catalog.application.port.in.query;

import backend.catalog.domain.model.Category;

import java.util.List;

public interface ListCategoriesUseCase {
    List<Category> listCategories();
}
