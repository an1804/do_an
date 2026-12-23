package backend.inventory.adapter.in.web;

import backend.inventory.application.port.in.query.ListPublicProductVariantsUseCase;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PublicInventoryController {

    private final ListPublicProductVariantsUseCase listPublicProductVariantsUseCase;

    public PublicInventoryController(ListPublicProductVariantsUseCase listPublicProductVariantsUseCase) {
        this.listPublicProductVariantsUseCase = listPublicProductVariantsUseCase;
    }

    @GetMapping("/api/products/{slug}/variants")
    public List<ListPublicProductVariantsUseCase.PublicProductVariant> variants(@PathVariable String slug) {
        return listPublicProductVariantsUseCase.listBySlug(slug);
    }
}
