package backend.loyalty.adapter.out.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "loyalty_settings")
@Getter
@Setter
@NoArgsConstructor
public class LoyaltySettingsEntity {

    @Id
    private Short id = 1;

    @Column(name = "earn_spend_vnd", nullable = false)
    private long earnSpendVnd = 100_000L;

    @Column(name = "earn_points", nullable = false)
    private int earnPoints = 1;

    @Column(name = "redeem_vnd_per_point", nullable = false)
    private long redeemVndPerPoint = 1_000L;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();
}
