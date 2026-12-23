package backend.flashsale.adapter.out.persistence.repository;

import backend.flashsale.adapter.out.persistence.entity.FlashSaleItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface FlashSaleItemJpaRepository extends JpaRepository<FlashSaleItemEntity, Long> {

    @Query("""
            select i from FlashSaleItemEntity i
            join fetch i.slot s
            where i.productId = :productId
              and s.active = true
              and s.startsAt <= :now
              and s.endsAt > :now
              and i.soldQuantity < i.quantity
            order by i.flashPrice asc, i.id asc
            """)
    List<FlashSaleItemEntity> findLiveAvailable(@Param("productId") Long productId, @Param("now") Instant now);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            update FlashSaleItemEntity i
            set i.soldQuantity = i.soldQuantity + :quantity
            where i.id = :id
              and :quantity > 0
              and i.soldQuantity + :quantity <= i.quantity
            """)
    int tryConsume(@Param("id") Long id, @Param("quantity") int quantity);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            update FlashSaleItemEntity i
            set i.soldQuantity = i.soldQuantity - :quantity
            where i.id = :id
              and :quantity > 0
              and i.soldQuantity >= :quantity
            """)
    int release(@Param("id") Long id, @Param("quantity") int quantity);
}
