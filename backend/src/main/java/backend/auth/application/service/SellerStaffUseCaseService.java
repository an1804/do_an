package backend.auth.application.service;

import backend.auth.application.port.in.CreateSellerAccountUseCase;
import backend.auth.application.port.in.command.CreateSellerAccountCommand;
import backend.auth.application.port.in.query.ListAdminSellerStaffUseCase;
import backend.auth.application.port.in.query.ListSellerStaffUseCase;
import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.shared.exception.AuthException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class SellerStaffUseCaseService implements
        ListSellerStaffUseCase,
        ListAdminSellerStaffUseCase,
        CreateSellerAccountUseCase {

    private final AuthAccountPort authAccountPort;
    private final PasswordEncoder passwordEncoder;
    private final String shopOwnerEmail;

    public SellerStaffUseCaseService(
            AuthAccountPort authAccountPort,
            PasswordEncoder passwordEncoder,
            @Value("${app.seed.seller-email}") String shopOwnerEmail
    ) {
        this.authAccountPort = authAccountPort;
        this.passwordEncoder = passwordEncoder;
        this.shopOwnerEmail = shopOwnerEmail;
    }

    @Override
    public List<SellerMembership> list(String actorEmail) {
        return authAccountPort.listSellerStaff(requireMembership(actorEmail).sellerId());
    }

    @Override
    public List<SellerMembership> listAll() {
        return authAccountPort.listSellerStaff(requireShopSellerId());
    }

    @Override
    @Transactional
    public SellerMembership create(CreateSellerAccountCommand command) {
        Long sellerId = requireShopSellerId();
        String fullName = required(command.fullName(), "Ho ten khong duoc de trong");
        String email = normalizeEmail(command.email());
        String password = required(command.password(), "Mat khau khong duoc de trong");
        String employeeCode = required(command.employeeCode(), "Ma nhan vien khong duoc de trong");
        if (password.length() < 6) {
            throw new AuthException("Mat khau phai co it nhat 6 ky tu");
        }
        if (!employeeCode.matches("\\d{4,32}")) {
            throw new AuthException("Ma nhan vien khong hop le");
        }
        if (authAccountPort.existsByEmail(email)) {
            throw new AuthException("Email nay da duoc dang ky");
        }
        if (authAccountPort.existsSellerStaffByEmployeeCode(employeeCode)) {
            throw new AuthException("Ma nhan vien da ton tai");
        }

        Account account = new Account(
                null,
                email,
                passwordEncoder.encode(password),
                fullName,
                Role.SELLER,
                true
        );
        Account saved = authAccountPort.saveSellerStaffAccount(account, sellerId, SellerStaffRole.STAFF, employeeCode);
        return authAccountPort.findSellerMembershipByEmail(saved.email())
                .orElseThrow(() -> new AuthException("Khong the tao tai khoan seller"));
    }

    private Long requireShopSellerId() {
        String email = shopOwnerEmail == null ? "" : shopOwnerEmail.toLowerCase(Locale.ROOT);
        return authAccountPort.findSellerMembershipByEmail(email)
                .map(SellerMembership::sellerId)
                .orElseThrow(() -> new AuthException("Chua cau hinh shop ban hang"));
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
