package backend.membership.adapter.out.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "membership_tier")
@Getter
@Setter
@NoArgsConstructor
public class MembershipTierEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 32)
    private String code;

    @Column(nullable = false, length = 64)
    private String label;

    @Column(name = "min_lifetime_spent", nullable = false)
    private long minLifetimeSpent = 0L;

    @Column(name = "earn_multiplier", nullable = false, precision = 6, scale = 2)
    private BigDecimal earnMultiplier = BigDecimal.ONE;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder = 0;

    @Column(nullable = false, length = 32)
    private String badge = "STANDARD";

    @Column(nullable = false)
    private boolean active = true;
}
