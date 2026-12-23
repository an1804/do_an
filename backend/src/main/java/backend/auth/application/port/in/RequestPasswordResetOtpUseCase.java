package backend.auth.application.port.in;

import backend.auth.application.model.RegisterOtpResult;

public interface RequestPasswordResetOtpUseCase {
    RegisterOtpResult requestPasswordResetOtp(String email);
}
