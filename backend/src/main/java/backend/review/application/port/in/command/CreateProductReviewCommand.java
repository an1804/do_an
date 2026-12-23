package backend.review.application.port.in.command;

public record CreateProductReviewCommand(
        String customerEmail,
        Long productId,
        int rating,
        String comment
) {
}
