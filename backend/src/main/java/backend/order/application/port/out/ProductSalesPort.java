package backend.order.application.port.out;

/**
 * Completed-order sales volume for catalog display.
 */
public interface ProductSalesPort {
    long completedQuantitySold(Long productId);
}
