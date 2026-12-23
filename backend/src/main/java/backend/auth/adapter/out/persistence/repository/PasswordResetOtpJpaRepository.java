package backend.auth.adapter.out.persistence.repository;

import backend.auth.adapter.out.persistence.entity.PasswordResetOtpEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PasswordResetOtpJpaRepository extends JpaRepository<PasswordResetOtpEntity, Long> {
    Optional<PasswordResetOtpEntity> findByEmailIgnoreCase(String email);

    void deleteByEmailIgnoreCase(String email);
}
