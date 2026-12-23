package backend.auth.adapter.out.persistence.entity;

import backend.auth.domain.model.SellerStaffRole;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(
        name = "seller_staff",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"account_id"}),
                @UniqueConstraint(columnNames = {"seller_id", "account_id"})
        }
)
@Getter
@Setter
@NoArgsConstructor
public class SellerStaffEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "seller_id", nullable = false)
    private SellerEntity seller;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "account_id", nullable = false, unique = true)
    private AccountEntity account;

    @Enumerated(EnumType.STRING)
    @Column(name = "staff_role", nullable = false, length = 16)
    private SellerStaffRole staffRole = SellerStaffRole.STAFF;

    @Column(name = "store_id")
    private Long storeId;

    @Column(name = "employee_code", length = 32)
    private String employeeCode;
}
