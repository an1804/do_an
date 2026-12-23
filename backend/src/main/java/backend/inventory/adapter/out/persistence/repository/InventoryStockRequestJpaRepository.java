package backend.inventory.adapter.out.persistence.repository;

import backend.inventory.adapter.out.persistence.entity.InventoryStockRequestEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface InventoryStockRequestJpaRepository extends JpaRepository<InventoryStockRequestEntity, Long> {

    Optional<InventoryStockRequestEntity> findByIdAndSellerId(Long id, Long sellerId);

    Optional<InventoryStockRequestEntity> findFirstBySellerIdAndVariantIdAndStatus(
            Long sellerId,
            Long variantId,
            String status
    );

    @Query("""
            select r from InventoryStockRequestEntity r
            where r.sellerId = :sellerId
              and (:status is null or r.status = :status)
            order by r.createdAt desc, r.id desc
            """)
    List<InventoryStockRequestEntity> findForSeller(
            @Param("sellerId") Long sellerId,
            @Param("status") String status,
            org.springframework.data.domain.Pageable pageable
    );

    List<InventoryStockRequestEntity> findBySellerIdAndVariantIdAndStatus(
            Long sellerId,
            Long variantId,
            String status
    );
}
