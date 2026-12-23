package backend.auth.application.port.in.command;

public record ResetPasswordCommand(String email, String code, String newPassword) {
}
