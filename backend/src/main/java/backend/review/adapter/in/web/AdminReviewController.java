package backend.review.adapter.in.web;

import backend.review.adapter.in.web.dto.ProductReviewResponse;
import backend.review.adapter.in.web.dto.ReplyProductReviewRequest;
import backend.review.adapter.in.web.dto.UpdateReviewVisibilityRequest;
import backend.review.application.port.in.ReplyProductReviewUseCase;
import backend.review.application.port.in.UpdateReviewVisibilityUseCase;
import backend.review.application.port.in.query.ListAdminReviewsUseCase;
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
@RequestMapping("/api/admin/reviews")
public class AdminReviewController {

    private final ListAdminReviewsUseCase listAdminReviewsUseCase;
    private final UpdateReviewVisibilityUseCase updateReviewVisibilityUseCase;
    private final ReplyProductReviewUseCase replyProductReviewUseCase;

    public AdminReviewController(
            ListAdminReviewsUseCase listAdminReviewsUseCase,
            UpdateReviewVisibilityUseCase updateReviewVisibilityUseCase,
            ReplyProductReviewUseCase replyProductReviewUseCase
    ) {
        this.listAdminReviewsUseCase = listAdminReviewsUseCase;
        this.updateReviewVisibilityUseCase = updateReviewVisibilityUseCase;
        this.replyProductReviewUseCase = replyProductReviewUseCase;
    }

    @GetMapping
    public List<ProductReviewResponse> list(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) Boolean hidden
    ) {
        return listAdminReviewsUseCase.listAll(q, hidden).stream()
                .map(ReviewWebMapper::toManagedResponse)
                .toList();
    }

    @PutMapping("/{id}/visibility")
    public ProductReviewResponse setVisibility(
            @PathVariable Long id,
            @RequestBody UpdateReviewVisibilityRequest request
    ) {
        return ReviewWebMapper.toReviewResponse(
                updateReviewVisibilityUseCase.setHidden(id, request != null && request.isHidden())
        );
    }

    @PutMapping("/{id}/reply")
    public ProductReviewResponse reply(
            Authentication authentication,
            @PathVariable Long id,
            @RequestBody @Valid ReplyProductReviewRequest request
    ) {
        return ReviewWebMapper.toReviewResponse(
                replyProductReviewUseCase.replyAsAdmin(
                        authentication.getName(),
                        id,
                        request == null ? null : request.getReply()
                )
        );
    }
}
