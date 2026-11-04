package backend.order.domain.model;

public enum OrderStatus {
    PENDING,
    PROCESSING,
    SHIPPING,
    READY_FOR_PICKUP,
    COMPLETED,
    CANCELLED
}
