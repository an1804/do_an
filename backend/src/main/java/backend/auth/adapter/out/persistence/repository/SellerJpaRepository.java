package backend.auth.adapter.out.persistence.repository;

import backend.auth.adapter.out.persistence.entity.SellerEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface SellerJpaRepository extends JpaRepository<SellerEntity, Long> {
    Optional<SellerEntity> findByAccount_EmailIgnoreCase(String email);

    @Query("""
            select s from SellerEntity s
            join fetch s.account a
            where lower(a.email) = lower(:email)
            """)
    Optional<SellerEntity> findByAccountEmailFetch(@Param("email") String email);
}
