package backend.auth.application.port.in.command;

public record CreateSellerAccountCommand(
        String fullName,
        String email,
        String password,
        String employeeCode
) {
}
