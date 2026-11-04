package backend.auth.application.service;

import backend.auth.application.port.in.CreateSellerAccountUseCase;
import backend.auth.application.port.in.ListSellerStaffUseCase;
import backend.auth.application.port.in.command.CreateSellerAccountCommand;
import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.shared.exception.AuthException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class SellerStaffUseCaseService implements ListSellerStaffUseCase, CreateSellerAccountUseCase {

    private final AuthAccountPort authAccountPort;
    private final PasswordEncoder passwordEncoder;

    public SellerStaffUseCaseService(AuthAccountPort authAccountPort, PasswordEncoder passwordEncoder) {
        this.authAccountPort = authAccountPort;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public List<SellerMembership> list(String actorEmail) {
        return authAccountPort.listSellerStaff(requireMembership(actorEmail).sellerId());
    }

    @Override
    @Transactional
    public SellerMembership create(CreateSellerAccountCommand command) {
        SellerMembership actor = requireMembership(command.actorEmail());
        String fullName = required(command.fullName(), "Ho ten khong duoc de trong");
        String email = normalizeEmail(command.email());
        String password = required(command.password(), "Mat khau khong duoc de trong");
        if (password.length() < 6) {
            throw new AuthException("Mat khau phai co it nhat 6 ky tu");
        }
        if (authAccountPort.existsByEmail(email)) {
            throw new AuthException("Email nay da duoc dang ky");
        }

        Account account = new Account(
                null,
                email,
                passwordEncoder.encode(password),
                fullName,
                Role.SELLER,
                true
        );
        Account saved = authAccountPort.saveSellerStaffAccount(account, actor.sellerId(), SellerStaffRole.STAFF);
        return authAccountPort.findSellerMembershipByEmail(saved.email())
                .orElseThrow(() -> new AuthException("Khong the tao tai khoan seller"));
    }

    private SellerMembership requireMembership(String email) {
        if (email == null || email.isBlank()) {
            throw new AuthException("Phien dang nhap khong hop le");
        }
        return authAccountPort.findSellerMembershipByEmail(email.toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new AuthException("Tai khoan khong phai seller"));
    }

    private static String normalizeEmail(String email) {
        String value = required(email, "Email khong duoc de trong").toLowerCase(Locale.ROOT);
        if (!value.contains("@")) {
            throw new AuthException("Email khong hop le");
        }
        return value;
    }

    private static String required(String value, String message) {
        if (value == null || value.isBlank()) {
            throw new AuthException(message);
        }
        return value.trim();
    }
}
