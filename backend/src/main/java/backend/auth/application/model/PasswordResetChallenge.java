package backend.auth.application.model;

import java.time.Instant;

public record PasswordResetChallenge(
        String email,
        String fullName,
        String codeHash,
        Instant expiresAt,
        Instant sentAt,
        int attemptCount
) {
    public PasswordResetChallenge withCode(String newCodeHash, Instant newExpiresAt, Instant newSentAt) {
        return new PasswordResetChallenge(email, fullName, newCodeHash, newExpiresAt, newSentAt, 0);
    }

    public PasswordResetChallenge withAttemptCount(int nextAttemptCount) {
        return new PasswordResetChallenge(email, fullName, codeHash, expiresAt, sentAt, nextAttemptCount);
    }
}
