package backend.review.adapter.in.web;

import backend.review.adapter.in.web.dto.ProductReviewsResponse;
import backend.review.application.port.in.query.ListProductReviewsUseCase;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PublicReviewController {

    private final ListProductReviewsUseCase listProductReviewsUseCase;

    public PublicReviewController(ListProductReviewsUseCase listProductReviewsUseCase) {
        this.listProductReviewsUseCase = listProductReviewsUseCase;
    }

    @GetMapping("/api/products/{slug}/reviews")
    public ProductReviewsResponse list(
            @PathVariable String slug,
            @RequestParam(required = false, defaultValue = "20") int limit
    ) {
        return ReviewWebMapper.toResponse(listProductReviewsUseCase.listByProductSlug(slug, limit));
    }
}
