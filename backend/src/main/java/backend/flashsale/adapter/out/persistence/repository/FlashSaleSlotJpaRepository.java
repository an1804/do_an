package backend.flashsale.adapter.out.persistence.repository;

import backend.flashsale.adapter.out.persistence.entity.FlashSaleSlotEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface FlashSaleSlotJpaRepository extends JpaRepository<FlashSaleSlotEntity, Long> {

    @Query("""
            select distinct s from FlashSaleSlotEntity s
            left join fetch s.items
            order by s.startsAt asc
            """)
    List<FlashSaleSlotEntity> findAllFetchItems();

    @Query("""
            select s from FlashSaleSlotEntity s
            left join fetch s.items
            where s.id = :id
            """)
    Optional<FlashSaleSlotEntity> findByIdFetchItems(@Param("id") Long id);

    @Query("""
            select i.flashPrice from FlashSaleItemEntity i
            join i.slot s
            where i.productId = :productId
              and s.active = true
              and s.startsAt <= :now
              and s.endsAt > :now
              and i.soldQuantity < i.quantity
            order by i.flashPrice asc
            """)
    List<Long> findLiveFlashPrices(@Param("productId") Long productId, @Param("now") Instant now);
}
