package backend.catalog.adapter.in.web;

import backend.catalog.adapter.in.web.dto.UpsertCategoryRequest;
import backend.catalog.application.port.in.CreateCategoryUseCase;
import backend.catalog.application.port.in.DeleteCategoryUseCase;
import backend.catalog.application.port.in.UpdateCategoryUseCase;
import backend.catalog.application.port.in.query.ListCategoriesUseCase;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/categories")
public class AdminCategoryController {

    private final ListCategoriesUseCase listCategoriesUseCase;
    private final CreateCategoryUseCase createCategoryUseCase;
    private final UpdateCategoryUseCase updateCategoryUseCase;
    private final DeleteCategoryUseCase deleteCategoryUseCase;

    public AdminCategoryController(
            ListCategoriesUseCase listCategoriesUseCase,
            CreateCategoryUseCase createCategoryUseCase,
            UpdateCategoryUseCase updateCategoryUseCase,
            DeleteCategoryUseCase deleteCategoryUseCase
    ) {
        this.listCategoriesUseCase = listCategoriesUseCase;
        this.createCategoryUseCase = createCategoryUseCase;
        this.updateCategoryUseCase = updateCategoryUseCase;
        this.deleteCategoryUseCase = deleteCategoryUseCase;
    }

    @GetMapping
    public List<CategoryAdminResponse> list() {
        return listCategoriesUseCase.listCategories().stream()
                .map(c -> new CategoryAdminResponse(c.id(), c.slug(), c.label()))
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryAdminResponse create(@RequestBody @Valid UpsertCategoryRequest request) {
        var saved = createCategoryUseCase.create(request.getSlug(), request.getLabel());
        return new CategoryAdminResponse(saved.id(), saved.slug(), saved.label());
    }

    @PutMapping("/{id}")
    public CategoryAdminResponse update(
            @PathVariable Long id,
            @RequestBody @Valid UpsertCategoryRequest request
    ) {
        var saved = updateCategoryUseCase.update(id, request.getSlug(), request.getLabel());
        return new CategoryAdminResponse(saved.id(), saved.slug(), saved.label());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        deleteCategoryUseCase.delete(id);
    }

    public record CategoryAdminResponse(Long id, String slug, String label) {
    }
}
