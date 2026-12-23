package backend.auth.adapter.out.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "customer")
@Getter
@Setter
@NoArgsConstructor
public class CustomerEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "account_id", nullable = false, unique = true)
    private AccountEntity account;

    @Column(unique = true, length = 20)
    private String phone;

    @Column(name = "loyalty_points", nullable = false)
    private long loyaltyPoints = 0L;

    @Column(name = "membership_tier_code", nullable = false, length = 32)
    private String membershipTierCode = "STANDARD";

    @Column(name = "lifetime_spent", nullable = false)
    private long lifetimeSpent = 0L;

    @Column(name = "tier_manual_locked", nullable = false)
    private boolean tierManualLocked = false;
}
