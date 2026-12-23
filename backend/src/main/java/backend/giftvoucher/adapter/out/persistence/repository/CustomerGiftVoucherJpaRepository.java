package backend.giftvoucher.adapter.out.persistence.repository;

import backend.giftvoucher.adapter.out.persistence.entity.CustomerGiftVoucherEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface CustomerGiftVoucherJpaRepository extends JpaRepository<CustomerGiftVoucherEntity, Long> {
    Optional<CustomerGiftVoucherEntity> findByCodeIgnoreCase(String code);

    boolean existsByCampaignIdAndSourceOrderCode(Long campaignId, String sourceOrderCode);

    List<CustomerGiftVoucherEntity> findByCustomerPhoneOrderByIssuedAtDesc(String customerPhone);

    @Query("""
            SELECT v FROM CustomerGiftVoucherEntity v
            WHERE v.customerPhone = :phone
              AND v.used = false
              AND v.expiresAt >= :now
            ORDER BY v.issuedAt DESC
            """)
    List<CustomerGiftVoucherEntity> findUsableByPhone(@Param("phone") String phone, @Param("now") Instant now);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE CustomerGiftVoucherEntity v
            SET v.used = true, v.usedOrderCode = :orderCode
            WHERE UPPER(v.code) = UPPER(:code)
              AND v.used = false
            """)
    int tryMarkUsed(@Param("code") String code, @Param("orderCode") String orderCode);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE CustomerGiftVoucherEntity v
            SET v.used = false, v.usedOrderCode = null
            WHERE UPPER(v.code) = UPPER(:code)
              AND v.used = true
              AND v.usedOrderCode = :orderCode
            """)
    int releaseUsed(@Param("code") String code, @Param("orderCode") String orderCode);
}
