package backend.giftvoucher.adapter.out.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(
        name = "customer_gift_voucher",
        uniqueConstraints = @UniqueConstraint(
                name = "uk_customer_gift_voucher_campaign_order",
                columnNames = {"campaign_id", "source_order_code"}
        )
)
@Getter
@Setter
@NoArgsConstructor
public class CustomerGiftVoucherEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(name = "campaign_id", nullable = false)
    private Long campaignId;

    @Column(name = "customer_phone", nullable = false, length = 20)
    private String customerPhone;

    @Column(name = "reward_amount_vnd", nullable = false)
    private long rewardAmountVnd;

    @Column(name = "redeem_category_slug", nullable = false, length = 64)
    private String redeemCategorySlug;

    @Column(name = "source_order_code", nullable = false, length = 32)
    private String sourceOrderCode;

    @Column(name = "issued_at", nullable = false)
    private Instant issuedAt = Instant.now();

    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    @Column(nullable = false)
    private boolean used = false;

    @Column(name = "used_order_code", length = 32)
    private String usedOrderCode;
}
