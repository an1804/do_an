package backend.auth.adapter.out.persistence.repository;

import backend.auth.adapter.out.persistence.entity.SellerStaffEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface SellerStaffJpaRepository extends JpaRepository<SellerStaffEntity, Long> {

    boolean existsByAccount_Id(Long accountId);

    boolean existsBySeller_IdAndAccount_Id(Long sellerId, Long accountId);

    boolean existsByEmployeeCodeIgnoreCase(String employeeCode);

    @Query("""
            select s from SellerStaffEntity s
            join fetch s.seller
            join fetch s.account
            where lower(s.account.email) = lower(:email)
            """)
    Optional<SellerStaffEntity> findByAccountEmail(@Param("email") String email);

    @Query("""
            select s from SellerStaffEntity s
            join fetch s.account
            where s.seller.id = :sellerId
            order by s.staffRole asc, s.account.fullName asc
            """)
    List<SellerStaffEntity> findBySellerId(@Param("sellerId") Long sellerId);

    long countByStoreId(Long storeId);

    Optional<SellerStaffEntity> findByAccount_Id(Long accountId);
}
