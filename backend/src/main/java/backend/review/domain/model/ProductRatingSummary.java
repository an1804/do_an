package backend.review.domain.model;

public record ProductRatingSummary(
        double average,
        long count,
        long star5,
        long star4,
        long star3,
        long star2,
        long star1
) {
    public static ProductRatingSummary empty() {
        return new ProductRatingSummary(0d, 0L, 0L, 0L, 0L, 0L, 0L);
    }

    public long countForStar(int star) {
        return switch (star) {
            case 5 -> star5;
            case 4 -> star4;
            case 3 -> star3;
            case 2 -> star2;
            case 1 -> star1;
            default -> 0L;
        };
    }
}
