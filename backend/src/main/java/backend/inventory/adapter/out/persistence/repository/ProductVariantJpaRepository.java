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
            join fetch p.seller
            where p.id = :productId
              and v.active = true
            """)
    List<ProductVariantEntity> findAllByProductId(@Param("productId") Long productId);

    @Query("""
            select v from ProductVariantEntity v
            join fetch v.product p
            join fetch p.category
            join fetch p.seller
            where p.id = :productId
            """)
    List<ProductVariantEntity> findAllByProductIdIncludingInactive(@Param("productId") Long productId);

    @Query("""
            select v from ProductVariantEntity v
            join fetch v.product p
            join fetch p.category
            join fetch p.seller
            where p.id in :productIds
              and v.active = true
            """)
    List<ProductVariantEntity> findAllByProductIds(@Param("productIds") List<Long> productIds);

    @Query("""
            select v from ProductVariantEntity v
            join fetch v.product p
            join fetch p.category
            join fetch p.seller s
            where s.id = :sellerId
              and v.active = true
              and (
                   :query = ''
                   or lower(p.name) like lower(concat('%', :query, '%'))
                   or lower(p.slug) like lower(concat('%', :query, '%'))
                   or lower(v.storage) like lower(concat('%', :query, '%'))
                   or lower(v.colorName) like lower(concat('%', :query, '%'))
                   or lower(v.color) like lower(concat('%', :query, '%'))
              )
              and (:lowStockOnly = false or (v.stock > 0 and v.stock <= 5))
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
            where v.id = :id and s.id = :sellerId and v.active = true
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

    long countByProduct_Seller_IdAndStockLessThanEqualAndStockGreaterThan(Long sellerId, int maxStock, int minStock);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            update ProductVariantEntity v
            set v.stock = v.stock - :quantity
            where v.id = :id and v.stock >= :quantity
            """)
    int decrementStock(@Param("id") Long id, @Param("quantity") int quantity);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            update ProductVariantEntity v
            set v.stock = v.stock + :quantity
            where v.id = :id and :quantity > 0
            """)
    int incrementStock(@Param("id") Long id, @Param("quantity") int quantity);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            update ProductVariantEntity v
            set v.stock = 0
            where v.product.id in :productIds
            """)
    int zeroStockForProductIds(@Param("productIds") List<Long> productIds);
}
