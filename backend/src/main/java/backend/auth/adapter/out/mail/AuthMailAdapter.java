package backend.auth.adapter.out.mail;

import backend.auth.application.port.out.AuthMailPort;
import backend.shared.exception.AuthException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

@Component
public class AuthMailAdapter implements AuthMailPort {

    private static final Logger log = LoggerFactory.getLogger(AuthMailAdapter.class);

    private final JavaMailSender mailSender;
    private final String username;
    private final String from;

    public AuthMailAdapter(
            JavaMailSender mailSender,
            @Value("${spring.mail.username:}") String username,
            @Value("${app.mail.from:}") String from
    ) {
        this.mailSender = mailSender;
        this.username = username;
        this.from = from;
    }

    @Override
    public void sendRegisterOtp(String toEmail, String fullName, String code) {
        sendOtpMail(
                toEmail,
                fullName,
                code,
                "Mã xác nhận đăng ký thegioicongnghe",
                "Mã xác nhận đăng ký tài khoản thegioicongnghe của bạn là: ",
                "Nếu bạn không đăng ký, hãy bỏ qua email này.\n"
        );
    }

    @Override
    public void sendPasswordResetOtp(String toEmail, String fullName, String code) {
        sendOtpMail(
                toEmail,
                fullName,
                code,
                "Mã đặt lại mật khẩu thegioicongnghe",
                "Mã đặt lại mật khẩu thegioicongnghe của bạn là: ",
                "Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này.\n"
        );
    }

    private void sendOtpMail(
            String toEmail,
            String fullName,
            String code,
            String subject,
            String codePrefix,
            String footer
    ) {
        if (!StringUtils.hasText(username)) {
            throw new AuthException("Chua cau hinh email. Dat MAIL_USERNAME va MAIL_PASSWORD.");
        }
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, false, "UTF-8");
            helper.setFrom(StringUtils.hasText(from) ? from : username);
            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(
                    "Xin chào " + fullName + ",\n\n"
                            + codePrefix + code + "\n"
                            + "Mã có hiệu lực trong 2 phút.\n\n"
                            + footer,
                    false
            );
            mailSender.send(message);
        } catch (AuthException ex) {
            throw ex;
        } catch (Exception ex) {
            log.error("Failed to send auth OTP to {}", toEmail, ex);
            throw new AuthException("Khong gui duoc email xac nhan. Vui long thu lai.");
        }
    }
}
