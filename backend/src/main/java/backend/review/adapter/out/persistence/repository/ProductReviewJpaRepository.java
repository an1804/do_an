package backend.review.adapter.out.persistence.repository;

import backend.review.adapter.out.persistence.entity.ProductReviewEntity;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ProductReviewJpaRepository extends JpaRepository<ProductReviewEntity, Long> {

    boolean existsByProductIdAndAccountId(Long productId, Long accountId);

    List<ProductReviewEntity> findByAccountIdOrderByCreatedAtDesc(Long accountId);

    @Query("""
            select count(r)
            from ProductReviewEntity r
            where r.productId = :productId and r.hidden = false
            """)
    long countVisibleByProductId(@Param("productId") Long productId);

    List<ProductReviewEntity> findByProductIdAndHiddenFalseOrderByCreatedAtDesc(Long productId, Pageable pageable);

    @Query("""
            select coalesce(avg(r.rating), 0)
            from ProductReviewEntity r
            where r.productId = :productId and r.hidden = false
            """)
    Double averageVisibleRating(@Param("productId") Long productId);

    @Query("""
            select r.rating, count(r)
            from ProductReviewEntity r
            where r.productId = :productId and r.hidden = false
            group by r.rating
            """)
    List<Object[]> countVisibleGroupedByRating(@Param("productId") Long productId);

    @Query("""
            select r
            from ProductReviewEntity r
            where (:hidden is null or r.hidden = :hidden)
              and (
                :searching = false
                or lower(r.authorName) like lower(concat('%', :query, '%'))
                or lower(r.comment) like lower(concat('%', :query, '%'))
              )
            order by r.createdAt desc
            """)
    List<ProductReviewEntity> findManagedAll(
            @Param("searching") boolean searching,
            @Param("query") String query,
            @Param("hidden") Boolean hidden
    );

    @Query("""
            select r
            from ProductReviewEntity r
            where r.productId in (
                select p.id from ProductEntity p where p.seller.id = :sellerId
            )
              and (
                :searching = false
                or lower(r.authorName) like lower(concat('%', :query, '%'))
                or lower(r.comment) like lower(concat('%', :query, '%'))
              )
            order by r.createdAt desc
            """)
    List<ProductReviewEntity> findManagedBySeller(
            @Param("sellerId") Long sellerId,
            @Param("searching") boolean searching,
            @Param("query") String query
    );
}
