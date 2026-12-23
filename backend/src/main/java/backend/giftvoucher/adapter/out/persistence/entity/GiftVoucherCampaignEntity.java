package backend.giftvoucher.adapter.out.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "gift_voucher_campaign")
@Getter
@Setter
@NoArgsConstructor
public class GiftVoucherCampaignEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, length = 500)
    private String description = "";

    @Column(name = "trigger_category_slug", nullable = false, length = 64)
    private String triggerCategorySlug;

    /** Comma-separated brand slugs; blank = all brands. */
    @Column(name = "trigger_brand_slugs", nullable = false, length = 255)
    private String triggerBrandSlugs = "";

    @Column(name = "redeem_category_slug", nullable = false, length = 64)
    private String redeemCategorySlug;

    @Column(name = "reward_amount_vnd", nullable = false)
    private long rewardAmountVnd;

    @Column(name = "valid_days", nullable = false)
    private int validDays = 30;

    @Column(nullable = false)
    private boolean active = true;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();
}
