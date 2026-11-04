package backend.auth.application.port.in.command;

public record CreateSellerAccountCommand(
        String actorEmail,
        String fullName,
        String email,
        String password
) {
}
