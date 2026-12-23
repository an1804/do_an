package backend.auth.adapter.out.persistence;

import backend.auth.adapter.out.persistence.entity.PasswordResetOtpEntity;
import backend.auth.adapter.out.persistence.repository.PasswordResetOtpJpaRepository;
import backend.auth.application.model.PasswordResetChallenge;
import backend.auth.application.port.out.PasswordResetOtpPort;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Component
public class PasswordResetOtpPersistenceAdapter implements PasswordResetOtpPort {

    private final PasswordResetOtpJpaRepository repository;

    public PasswordResetOtpPersistenceAdapter(PasswordResetOtpJpaRepository repository) {
        this.repository = repository;
    }

    @Override
    @Transactional
    public void save(PasswordResetChallenge challenge) {
        PasswordResetOtpEntity entity = repository.findByEmailIgnoreCase(challenge.email())
                .orElseGet(PasswordResetOtpEntity::new);
        entity.setEmail(challenge.email());
        entity.setFullName(challenge.fullName());
        entity.setCodeHash(challenge.codeHash());
        entity.setExpiresAt(challenge.expiresAt());
        entity.setSentAt(challenge.sentAt());
        entity.setAttemptCount(challenge.attemptCount());
        repository.save(entity);
    }

    @Override
    public Optional<PasswordResetChallenge> findByEmail(String email) {
        return repository.findByEmailIgnoreCase(email).map(entity -> new PasswordResetChallenge(
                entity.getEmail(),
                entity.getFullName(),
                entity.getCodeHash(),
                entity.getExpiresAt(),
                entity.getSentAt(),
                entity.getAttemptCount()
        ));
    }

    @Override
    @Transactional
    public void deleteByEmail(String email) {
        repository.deleteByEmailIgnoreCase(email);
    }
}
