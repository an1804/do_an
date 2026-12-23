package backend.review.adapter.in.web;

import backend.review.adapter.in.web.dto.ProductReviewResponse;
import backend.review.adapter.in.web.dto.ReplyProductReviewRequest;
import backend.review.application.port.in.ReplyProductReviewUseCase;
import backend.review.application.port.in.query.ListSellerReviewsUseCase;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/reviews")
public class SellerReviewController {

    private final ListSellerReviewsUseCase listSellerReviewsUseCase;
    private final ReplyProductReviewUseCase replyProductReviewUseCase;

    public SellerReviewController(
            ListSellerReviewsUseCase listSellerReviewsUseCase,
            ReplyProductReviewUseCase replyProductReviewUseCase
    ) {
        this.listSellerReviewsUseCase = listSellerReviewsUseCase;
        this.replyProductReviewUseCase = replyProductReviewUseCase;
    }

    @GetMapping
    public List<ProductReviewResponse> list(
            Authentication authentication,
            @RequestParam(required = false) String q
    ) {
        return listSellerReviewsUseCase.listForSeller(authentication.getName(), q).stream()
                .map(ReviewWebMapper::toManagedResponse)
                .toList();
    }

    @PutMapping("/{id}/reply")
    public ProductReviewResponse reply(
            Authentication authentication,
            @PathVariable Long id,
            @RequestBody @Valid ReplyProductReviewRequest request
    ) {
        return ReviewWebMapper.toReviewResponse(
                replyProductReviewUseCase.replyAsSeller(
                        authentication.getName(),
                        id,
                        request == null ? null : request.getReply()
                )
        );
    }
}
