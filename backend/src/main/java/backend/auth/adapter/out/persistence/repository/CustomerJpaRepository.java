package backend.auth.adapter.out.persistence.repository;

import backend.auth.adapter.out.persistence.entity.CustomerEntity;
import backend.auth.domain.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CustomerJpaRepository extends JpaRepository<CustomerEntity, Long> {
    boolean existsByPhone(String phone);

    @Query("""
            select c from CustomerEntity c
            join fetch c.account a
            where a.role = :role
            order by a.createdAt desc
            """)
    List<CustomerEntity> findAllByAccountRole(@Param("role") Role role);

    @Query("select c from CustomerEntity c join fetch c.account where c.phone = :phone")
    Optional<CustomerEntity> findByPhoneWithAccount(@Param("phone") String phone);

    @Query("select c from CustomerEntity c join fetch c.account a where lower(a.email) = lower(:email)")
    Optional<CustomerEntity> findByAccountEmailIgnoreCaseWithAccount(@Param("email") String email);

    Optional<CustomerEntity> findByAccount_EmailIgnoreCase(String email);

    @Query("select c from CustomerEntity c join fetch c.account a where a.id = :accountId")
    Optional<CustomerEntity> findByAccount_IdWithAccount(@Param("accountId") Long accountId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE CustomerEntity c
            SET c.loyaltyPoints = c.loyaltyPoints + :points
            WHERE c.phone = :phone
            """)
    int creditPoints(@Param("phone") String phone, @Param("points") long points);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE CustomerEntity c
            SET c.loyaltyPoints = c.loyaltyPoints - :points
            WHERE c.phone = :phone
              AND c.loyaltyPoints >= :points
            """)
    int tryDebitPoints(@Param("phone") String phone, @Param("points") long points);
}
