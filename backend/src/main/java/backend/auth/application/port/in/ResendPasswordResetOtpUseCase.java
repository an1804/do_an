package backend.auth.application.port.in;

import backend.auth.application.model.RegisterOtpResult;

public interface ResendPasswordResetOtpUseCase {
    RegisterOtpResult resendPasswordResetOtp(String email);
}
