package backend.order.adapter.out.persistence.entity;

import backend.order.domain.model.DeliveryType;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.PaymentMethod;
import backend.order.domain.model.SalesChannel;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "shop_order")
@Getter
@Setter
@NoArgsConstructor
public class OrderEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 32)
    private String code;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    private OrderStatus status = OrderStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(name = "delivery_type", nullable = false, length = 16)
    private DeliveryType deliveryType;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method", nullable = false, length = 24)
    private PaymentMethod paymentMethod = PaymentMethod.QR_TRANSFER;

    @Enumerated(EnumType.STRING)
    @Column(name = "sales_channel", nullable = false, length = 16)
    private SalesChannel salesChannel = SalesChannel.ONLINE;

    @Column(name = "customer_title", nullable = false, length = 8)
    private String customerTitle;

    @Column(name = "customer_name", nullable = false, length = 120)
    private String customerName;

    @Column(name = "customer_phone", nullable = false, length = 20)
    private String customerPhone;

    @Column(nullable = false, length = 80)
    private String city;

    @Column(nullable = false, length = 80)
    private String district;

    @Column(nullable = false, length = 255)
    private String address;

    @Column(name = "voucher_code", length = 32)
    private String voucherCode;

    @Column(nullable = false)
    private long subtotal;

    @Column(name = "voucher_discount", nullable = false)
    private long voucherDiscount;

    @Column(name = "points_discount", nullable = false)
    private long pointsDiscount;

    @Column(nullable = false)
    private long total;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    @Column(name = "completed_at")
    private Instant completedAt;

    /** When QR/SePay payment was confirmed; null = unpaid for QR_TRANSFER. */
    @Column(name = "paid_at")
    private Instant paidAt;

    @Column(name = "sold_by_email", length = 255)
    private String soldByEmail;

    @Column(name = "loyalty_awarded", nullable = false)
    private boolean loyaltyAwarded = false;

    /** True after loyalty points for pointsDiscount were actually debited. */
    @Column(name = "points_redeemed", nullable = false)
    private boolean pointsRedeemed = false;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("id ASC")
    private List<OrderItemEntity> items = new ArrayList<>();
}
