package backend.inventory.adapter.out.persistence.repository;

import backend.inventory.adapter.out.persistence.entity.InventoryStockLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface InventoryStockLogJpaRepository extends JpaRepository<InventoryStockLogEntity, Long> {

    @Query("""
            select l from InventoryStockLogEntity l
            where l.sellerId = :sellerId
              and l.variantId = :variantId
            order by l.createdAt desc, l.id desc
            """)
    List<InventoryStockLogEntity> findRecentForVariant(
            @Param("sellerId") Long sellerId,
            @Param("variantId") Long variantId
    );
}
