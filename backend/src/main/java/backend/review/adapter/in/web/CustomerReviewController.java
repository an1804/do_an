package backend.review.adapter.in.web;

import backend.review.adapter.in.web.dto.CreateProductReviewRequest;
import backend.review.adapter.in.web.dto.CustomerReviewableResponse;
import backend.review.adapter.in.web.dto.ProductReviewResponse;
import backend.review.application.port.in.CreateProductReviewUseCase;
import backend.review.application.port.in.query.ListCustomerReviewablesUseCase;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/customer/reviews")
public class CustomerReviewController {

    private final CreateProductReviewUseCase createProductReviewUseCase;
    private final ListCustomerReviewablesUseCase listCustomerReviewablesUseCase;

    public CustomerReviewController(
            CreateProductReviewUseCase createProductReviewUseCase,
            ListCustomerReviewablesUseCase listCustomerReviewablesUseCase
    ) {
        this.createProductReviewUseCase = createProductReviewUseCase;
        this.listCustomerReviewablesUseCase = listCustomerReviewablesUseCase;
    }

    @GetMapping("/pending")
    public List<CustomerReviewableResponse> pending(Authentication authentication) {
        return listCustomerReviewablesUseCase.listPending(authentication.getName()).stream()
                .map(ReviewWebMapper::toReviewableResponse)
                .toList();
    }

    @GetMapping
    public List<ProductReviewResponse> mine(Authentication authentication) {
        return listCustomerReviewablesUseCase.listMine(authentication.getName()).stream()
                .map(ReviewWebMapper::toManagedResponse)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductReviewResponse create(
            Authentication authentication,
            @RequestBody @Valid CreateProductReviewRequest request
    ) {
        return ReviewWebMapper.toReviewResponse(
                createProductReviewUseCase.create(ReviewWebMapper.toCommand(authentication.getName(), request))
        );
    }
}
