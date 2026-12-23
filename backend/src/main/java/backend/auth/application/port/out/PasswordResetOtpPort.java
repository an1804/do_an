package backend.auth.application.port.out;

import backend.auth.application.model.PasswordResetChallenge;

import java.util.Optional;

public interface PasswordResetOtpPort {
    void save(PasswordResetChallenge challenge);

    Optional<PasswordResetChallenge> findByEmail(String email);

    void deleteByEmail(String email);
}
