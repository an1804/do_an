package backend.voucher.adapter.out.persistence.repository;

import backend.voucher.adapter.out.persistence.entity.VoucherEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface VoucherJpaRepository extends JpaRepository<VoucherEntity, Long> {
    Optional<VoucherEntity> findByCodeIgnoreCase(String code);

    boolean existsByCodeIgnoreCase(String code);

    List<VoucherEntity> findByActiveTrueAndRemainingQuantityGreaterThanOrderByCreatedAtDesc(int remainingQuantity);

    List<VoucherEntity> findAllByOrderByCreatedAtDesc();

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE VoucherEntity v
            SET v.remainingQuantity = v.remainingQuantity - 1
            WHERE UPPER(v.code) = UPPER(:code)
              AND v.remainingQuantity > 0
            """)
    int tryConsumeOne(@Param("code") String code);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE VoucherEntity v
            SET v.remainingQuantity = v.remainingQuantity + 1
            WHERE UPPER(v.code) = UPPER(:code)
              AND v.remainingQuantity < v.totalQuantity
            """)
    int releaseOne(@Param("code") String code);
}
