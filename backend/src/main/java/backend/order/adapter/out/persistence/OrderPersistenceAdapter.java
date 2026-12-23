package backend.order.adapter.out.persistence;

import backend.order.adapter.out.persistence.entity.OrderEntity;
import backend.order.adapter.out.persistence.repository.OrderJpaRepository;
import backend.order.application.port.out.OrderPort;
import backend.order.application.port.out.ProductSalesPort;
import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;
import backend.order.domain.model.ShopOrder;
import backend.recommend.application.port.out.CoPurchasePort;
import backend.recommend.domain.model.CoPurchaseScore;
import backend.shared.exception.OrderException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Component
@Transactional(readOnly = true)
public class OrderPersistenceAdapter implements OrderPort, ProductSalesPort, CoPurchasePort {

    private final OrderJpaRepository orderJpaRepository;

    public OrderPersistenceAdapter(OrderJpaRepository orderJpaRepository) {
        this.orderJpaRepository = orderJpaRepository;
    }

    @Override
    @Transactional
    public ShopOrder save(ShopOrder order) {
        OrderEntity saved = orderJpaRepository.save(OrderPersistenceMapper.toNewEntity(order));
        return OrderPersistenceMapper.toDomain(saved);
    }

    @Override
    public Optional<ShopOrder> findByCode(String code) {
        return orderJpaRepository.findByCodeWithItems(code).map(OrderPersistenceMapper::toDomain);
    }

    @Override
    public List<ShopOrder> findByCustomerPhone(String phone, List<OrderStatus> statuses) {
        boolean noStatusFilter = statuses == null || statuses.isEmpty();
        List<OrderStatus> safeStatuses = noStatusFilter ? List.of(OrderStatus.PENDING) : statuses;
        return orderJpaRepository.findByCustomerPhone(phone, noStatusFilter, safeStatuses).stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public List<ShopOrder> findUnpaidQrPendingCreatedBefore(Instant cutoff) {
        if (cutoff == null) {
            return List.of();
        }
        return orderJpaRepository
                .findUnpaidQrPendingCreatedBefore(OrderStatus.PENDING, PaymentMethod.QR_TRANSFER, cutoff)
                .stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public List<ShopOrder> findUnpaidQrPendingByPhone(String phone) {
        if (phone == null || phone.isBlank()) {
            return List.of();
        }
        return orderJpaRepository
                .findUnpaidQrPendingByPhone(phone.trim(), OrderStatus.PENDING, PaymentMethod.QR_TRANSFER)
                .stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public boolean existsByCode(String code) {
        return orderJpaRepository.existsByCode(code);
    }

    @Override
    public List<ShopOrder> findSellerOrders(
            Long sellerId,
            List<OrderStatus> statuses,
            DeliveryType deliveryType,
            String categorySlug
    ) {
        boolean noStatusFilter = statuses == null || statuses.isEmpty();
        List<OrderStatus> safeStatuses = noStatusFilter ? List.of(OrderStatus.PENDING) : statuses;
        return orderJpaRepository
                .findSellerOrders(sellerId, noStatusFilter, safeStatuses, deliveryType, blankToNull(categorySlug))
                .stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public List<ShopOrder> findSellerOrdersBySoldBy(Long sellerId, String soldByEmail) {
        return orderJpaRepository.findSellerOrdersBySoldBy(sellerId, soldByEmail).stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public List<ShopOrder> findSellerCompletedOrdersBetween(Long sellerId, Instant fromInclusive, Instant toExclusive) {
        return orderJpaRepository
                .findSellerCompletedOrdersBetween(sellerId, OrderStatus.COMPLETED, fromInclusive, toExclusive)
                .stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<ShopOrder> findSellerOrderByCode(Long sellerId, String code) {
        return orderJpaRepository.findSellerOrderByCode(sellerId, code).map(OrderPersistenceMapper::toDomain);
    }

    @Override
    @Transactional
    public ShopOrder updateStatus(Long orderId, OrderStatus status) {
        return updateStatus(orderId, status, null);
    }

    @Override
    @Transactional
    public ShopOrder updateStatus(Long orderId, OrderStatus status, String soldByEmailIfBlank) {
        OrderEntity entity = orderJpaRepository.findById(orderId)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
        if (status != OrderStatus.CANCELLED
                && entity.getPaymentMethod() == PaymentMethod.QR_TRANSFER
                && entity.getPaidAt() == null) {
            throw new OrderException(HttpStatus.BAD_REQUEST, "Don QR chua thanh toan, khong the chuyen trang thai");
        }
        if (orderJpaRepository.updateStatusIfCurrent(orderId, entity.getStatus(), status) != 1) {
            throw new OrderException(HttpStatus.CONFLICT, "Don hang da duoc xu ly");
        }
        OrderEntity updated = orderJpaRepository.findById(orderId)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
        if (status == OrderStatus.COMPLETED && updated.getCompletedAt() == null) {
            updated.setCompletedAt(java.time.Instant.now());
        }
        if (soldByEmailIfBlank != null && !soldByEmailIfBlank.isBlank()
                && (updated.getSoldByEmail() == null || updated.getSoldByEmail().isBlank())) {
            updated.setSoldByEmail(soldByEmailIfBlank.trim().toLowerCase(java.util.Locale.ROOT));
        }
        OrderEntity saved = orderJpaRepository.save(updated);
        return orderJpaRepository.findByCodeWithItems(saved.getCode())
                .map(OrderPersistenceMapper::toDomain)
                .orElseGet(() -> OrderPersistenceMapper.toDomain(saved));
    }

    @Override
    @Transactional
    public Optional<ShopOrder> cancelIfOpen(Long orderId, boolean unpaidOnly) {
        if (orderId == null) {
            return Optional.empty();
        }
        List<OrderStatus> open = List.of(OrderStatus.PENDING, OrderStatus.PROCESSING);
        int updated = unpaidOnly
                ? orderJpaRepository.cancelIfUnpaidOpen(orderId, OrderStatus.CANCELLED, open)
                : orderJpaRepository.cancelIfOpen(orderId, OrderStatus.CANCELLED, open);
        if (updated != 1) {
            return Optional.empty();
        }
        return orderJpaRepository.findById(orderId)
                .flatMap(entity -> orderJpaRepository.findByCodeWithItems(entity.getCode()))
                .map(OrderPersistenceMapper::toDomain);
    }

    @Override
    @Transactional
    public ShopOrder markPaid(Long orderId, Instant paidAt) {
        Instant when = paidAt == null ? Instant.now() : paidAt;
        int marked = orderJpaRepository.markPaidAt(orderId, when, OrderStatus.CANCELLED);
        OrderEntity entity = orderJpaRepository.findById(orderId)
                .orElseThrow(() -> new OrderException(HttpStatus.NOT_FOUND, "Khong tim thay don hang"));
        if (entity.getStatus() == OrderStatus.CANCELLED) {
            throw new OrderException(HttpStatus.CONFLICT, "Don hang da huy, khong the xac nhan thanh toan");
        }
        if (marked == 0 && entity.getPaidAt() == null) {
            throw new OrderException(HttpStatus.CONFLICT, "Khong the xac nhan thanh toan");
        }
        if (entity.getStatus() == OrderStatus.PENDING) {
            if (entity.getSalesChannel() == backend.order.domain.model.SalesChannel.POS) {
                entity.setStatus(OrderStatus.COMPLETED);
                if (entity.getCompletedAt() == null) {
                    entity.setCompletedAt(when);
                }
            } else {
                entity.setStatus(OrderStatus.PROCESSING);
            }
            entity = orderJpaRepository.save(entity);
        }
        String paidCode = entity.getCode();
        OrderEntity paidEntity = entity;
        return orderJpaRepository.findByCodeWithItems(paidCode)
                .map(OrderPersistenceMapper::toDomain)
                .orElseGet(() -> OrderPersistenceMapper.toDomain(paidEntity));
    }

    @Override
    @Transactional
    public boolean markLoyaltyAwarded(Long orderId) {
        if (orderId == null) {
            return false;
        }
        return orderJpaRepository.markLoyaltyAwarded(orderId) > 0;
    }

    @Override
    @Transactional
    public boolean markPointsRedeemed(Long orderId) {
        if (orderId == null) {
            return false;
        }
        return orderJpaRepository.markPointsRedeemed(orderId) > 0;
    }

    @Override
    @Transactional
    public boolean clearPointsRedeemed(Long orderId) {
        if (orderId == null) {
            return false;
        }
        return orderJpaRepository.clearPointsRedeemed(orderId) > 0;
    }

    @Override
    public List<ShopOrder> findAllOrders(
            List<OrderStatus> statuses,
            DeliveryType deliveryType,
            String query,
            String categorySlug
    ) {
        boolean noStatusFilter = statuses == null || statuses.isEmpty();
        List<OrderStatus> safeStatuses = noStatusFilter ? List.of(OrderStatus.PENDING) : statuses;
        String q = query == null ? "" : query.trim();
        boolean queryBlank = q.isBlank();
        return orderJpaRepository
                .findAllFiltered(noStatusFilter, safeStatuses, deliveryType, queryBlank, q, blankToNull(categorySlug))
                .stream()
                .map(OrderPersistenceMapper::toDomain)
                .toList();
    }

    private static String blankToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim().toLowerCase(java.util.Locale.ROOT);
    }

    @Override
    public long sumCompletedTotalByPhone(String phone) {
        if (phone == null || phone.isBlank()) {
            return 0L;
        }
        return orderJpaRepository.sumTotalByPhoneAndStatus(phone, OrderStatus.COMPLETED);
    }

    @Override
    public long completedQuantitySold(Long productId) {
        if (productId == null) {
            return 0L;
        }
        return orderJpaRepository.sumQuantityByProductIdAndStatus(productId, OrderStatus.COMPLETED);
    }

    @Override
    public List<CoPurchaseScore> findCoPurchaseScores(Long productId, int fetchLimit) {
        if (productId == null || fetchLimit < 1) {
            return List.of();
        }
        List<Object[]> rows = orderJpaRepository.findCoPurchaseScores(
                productId,
                OrderStatus.COMPLETED.name(),
                fetchLimit
        );
        List<CoPurchaseScore> scores = new ArrayList<>();
        for (Object[] row : rows) {
            if (row == null || row.length < 2 || row[0] == null || row[1] == null) {
                continue;
            }
            long id = ((Number) row[0]).longValue();
            long count = ((Number) row[1]).longValue();
            scores.add(new CoPurchaseScore(id, count));
        }
        return List.copyOf(scores);
    }
}
