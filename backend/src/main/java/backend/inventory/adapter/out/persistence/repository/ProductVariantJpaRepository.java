package backend.inventory.adapter.out.persistence.repository;

import backend.inventory.adapter.out.persistence.entity.ProductVariantEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ProductVariantJpaRepository extends JpaRepository<ProductVariantEntity, Long> {

    boolean existsByProduct_Id(Long productId);

    @Query("""
            select v from ProductVariantEntity v
            join fetch v.product p
            join fetch p.category
            join fetch p.seller s
            where s.id = :sellerId
              and (
                   :query = ''
                   or lower(p.name) like lower(concat('%', :query, '%'))
                   or lower(v.storage) like lower(concat('%', :query, '%'))
                   or lower(v.colorName) like lower(concat('%', :query, '%'))
              )
              and (:lowStockOnly = false or v.stock < 5)
            order by v.stock asc, p.name asc
            """)
    List<ProductVariantEntity> searchForSeller(
            @Param("sellerId") Long sellerId,
            @Param("query") String query,
            @Param("lowStockOnly") boolean lowStockOnly
    );

    @Query("""
            select v from ProductVariantEntity v
            join fetch v.product p
            join fetch p.seller s
            where v.id = :id and s.id = :sellerId
            """)
    Optional<ProductVariantEntity> findByIdAndSeller(
            @Param("id") Long id,
            @Param("sellerId") Long sellerId
    );

    @Query("""
            select v from ProductVariantEntity v
            join fetch v.product p
            where p.id = :productId
              and lower(v.storage) = lower(:storage)
              and lower(v.color) = lower(:color)
            """)
    Optional<ProductVariantEntity> findByProductAndVariant(
            @Param("productId") Long productId,
            @Param("storage") String storage,
            @Param("color") String color
    );

    long countByProduct_Seller_IdAndStockLessThan(Long sellerId, int stock);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            update ProductVariantEntity v
            set v.stock = v.stock - :quantity
            where v.id = :id and v.stock >= :quantity
            """)
    int decrementStock(@Param("id") Long id, @Param("quantity") int quantity);
}
