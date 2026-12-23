package backend.auth.application.service;

import backend.auth.application.model.AuthResult;
import backend.auth.application.model.PasswordResetChallenge;
import backend.auth.application.model.RegisterOtpChallenge;
import backend.auth.application.port.in.command.LoginCommand;
import backend.auth.application.port.in.command.RegisterCustomerCommand;
import backend.auth.application.port.in.command.ResetPasswordCommand;
import backend.auth.application.port.in.command.VerifyRegisterOtpCommand;
import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.application.port.out.AuthMailPort;
import backend.auth.application.port.out.AuthSecurityPort;
import backend.auth.application.port.out.PasswordResetOtpPort;
import backend.auth.application.port.out.RegisterOtpPort;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.shared.exception.AuthException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.BadCredentialsException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class AuthUseCaseServiceTest {

    private FakeAccountPort accountPort;
    private FakeSecurityPort securityPort;
    private FakeOtpPort otpPort;
    private FakePasswordResetOtpPort resetOtpPort;
    private FakeMailPort mailPort;
    private AuthUseCaseService useCase;

    @BeforeEach
    void setUp() {
        accountPort = new FakeAccountPort();
        securityPort = new FakeSecurityPort();
        otpPort = new FakeOtpPort();
        resetOtpPort = new FakePasswordResetOtpPort();
        mailPort = new FakeMailPort();
        useCase = new AuthUseCaseService(
                accountPort,
                securityPort,
                otpPort,
                resetOtpPort,
                mailPort,
                new backend.loyalty.application.port.in.AwardLoyaltyForOrderUseCase() {
                    @Override
                    public long awardIfEligible(backend.order.domain.model.ShopOrder order) {
                        return 0L;
                    }

                    @Override
                    public long backfillCompletedOrders(String phone) {
                        return 0L;
                    }
                }
        );
    }

    @Test
    void registerSendsOtpThenCreatesAccountAfterVerify() {
        useCase.requestOtp(new RegisterCustomerCommand("Nguyen Van A", "a@example.com", "0901234567", "secret1"));

        assertNotNull(mailPort.lastCode);
        assertEquals("a@example.com", mailPort.lastEmail);

        AuthResult result = useCase.verifyOtp(new VerifyRegisterOtpCommand("a@example.com", mailPort.lastCode));

        assertEquals("CUSTOMER", result.role());
        assertEquals("a@example.com", result.email());
        assertEquals("Nguyen Van A", result.fullName());
        assertEquals("access-a@example.com", result.accessToken());
        assertEquals("refresh-a@example.com", result.refreshToken());
    }

    @Test
    void registerRejectsDuplicateEmail() {
        registerVerified("A", "a@example.com", "0901234567", "secret1");

        AuthException ex = assertThrows(AuthException.class, () ->
                useCase.requestOtp(new RegisterCustomerCommand("B", "a@example.com", "0909999999", "secret1")));
        assertEquals("Email nay da duoc dang ky", ex.getMessage());
    }

    @Test
    void verifyRejectsWrongOtp() {
        useCase.requestOtp(new RegisterCustomerCommand("A", "a@example.com", "0901234567", "secret1"));

        AuthException ex = assertThrows(AuthException.class, () ->
                useCase.verifyOtp(new VerifyRegisterOtpCommand("a@example.com", "000000")));
        assertEquals("Ma xac nhan khong dung", ex.getMessage());
    }

    @Test
    void loginReturnsTokensForEnabledAccount() {
        registerVerified("A", "a@example.com", "0901234567", "secret1");

        AuthResult result = useCase.login(new LoginCommand("a@example.com", "secret1"));

        assertEquals("access-a@example.com", result.accessToken());
        assertEquals("refresh-a@example.com", result.refreshToken());
        assertEquals("CUSTOMER", result.role());
    }

    @Test
    void loginAcceptsCustomerPhone() {
        registerVerified("A", "a@example.com", "0901234567", "secret1");

        AuthResult result = useCase.login(new LoginCommand("0901234567", "secret1"));

        assertEquals("access-a@example.com", result.accessToken());
        assertEquals("CUSTOMER", result.role());
    }

    @Test
    void loginRejectsDisabledAccount() {
        accountPort.save(new Account(1L, "a@example.com", "hash", "A", Role.CUSTOMER, false));

        AuthException ex = assertThrows(AuthException.class, () ->
                useCase.login(new LoginCommand("a@example.com", "secret1")));
        assertEquals("Tai khoan da bi vo hieu hoa", ex.getMessage());
    }

    @Test
    void loginRejectsUnknownAccountAfterAuthenticate() {
        securityPort.failAuthenticate = true;
        assertThrows(BadCredentialsException.class, () ->
                useCase.login(new LoginCommand("missing@example.com", "secret1")));
    }

    @Test
    void passwordResetUpdatesHashAndAllowsLogin() {
        registerVerified("A", "a@example.com", "0901234567", "secret1");

        useCase.requestPasswordResetOtp("a@example.com");
        assertNotNull(mailPort.lastResetCode);

        useCase.resetPassword(new ResetPasswordCommand("a@example.com", mailPort.lastResetCode, "secret2"));

        AuthResult result = useCase.login(new LoginCommand("a@example.com", "secret2"));
        assertEquals("CUSTOMER", result.role());
        assertTrue(accountPort.loadByEmail("a@example.com").orElseThrow().passwordHash().contains("secret2"));
    }

    @Test
    void passwordResetRejectsUnknownEmail() {
        AuthException ex = assertThrows(AuthException.class, () ->
                useCase.requestPasswordResetOtp("missing@example.com"));
        assertEquals("Email khong ton tai trong he thong", ex.getMessage());
    }

    private void registerVerified(String name, String email, String phone, String password) {
        useCase.requestOtp(new RegisterCustomerCommand(name, email, phone, password));
        useCase.verifyOtp(new VerifyRegisterOtpCommand(email, mailPort.lastCode));
    }

    private static final class FakeAccountPort implements AuthAccountPort {
        private final Map<String, Account> byEmail = new HashMap<>();
        private final Map<String, String> phones = new HashMap<>();
        private final AtomicLong ids = new AtomicLong(1);

        @Override
        public boolean existsByEmail(String email) {
            return byEmail.containsKey(email.toLowerCase());
        }

        @Override
        public boolean existsCustomerByPhone(String phone) {
            return phones.containsKey(phone);
        }

        @Override
        public Optional<Account> loadByEmail(String email) {
            return Optional.ofNullable(byEmail.get(email.toLowerCase()));
        }

        @Override
        public Optional<Account> loadByCustomerPhone(String phone) {
            String email = phones.get(phone);
            return email == null ? Optional.empty() : Optional.ofNullable(byEmail.get(email));
        }

        @Override
        public Optional<String> findCustomerPhoneByEmail(String email) {
            String normalized = email.toLowerCase();
            return phones.entrySet().stream()
                    .filter(entry -> entry.getValue().equals(normalized))
                    .map(Map.Entry::getKey)
                    .findFirst();
        }

        @Override
        public Account saveCustomer(Account account, String phone) {
            Account saved = save(account);
            phones.put(phone, saved.email());
            return saved;
        }

        @Override
        public Account saveAccount(Account account, Role role, String shopName) {
            return save(new Account(account.id(), account.email(), account.passwordHash(), account.fullName(), role, account.enabled()));
        }

        @Override
        public Account saveSellerStaffAccount(
                Account account,
                Long sellerId,
                backend.auth.domain.model.SellerStaffRole staffRole,
                String employeeCode
        ) {
            return save(new Account(account.id(), account.email(), account.passwordHash(), account.fullName(), Role.SELLER, account.enabled()));
        }

        @Override
        public boolean existsSellerStaffByEmployeeCode(String employeeCode) {
            return false;
        }

        @Override
        public void ensureSellerStaff(Long sellerId, Long accountId, backend.auth.domain.model.SellerStaffRole staffRole) {
        }

        @Override
        public Optional<backend.auth.domain.model.SellerMembership> findSellerMembershipByEmail(String email) {
            return Optional.empty();
        }

        @Override
        public Optional<Long> findOwnedSellerIdByEmail(String email) {
            return Optional.empty();
        }

        @Override
        public List<backend.auth.domain.model.SellerMembership> listSellerStaff(Long sellerId) {
            return List.of();
        }

        @Override
        public List<backend.auth.application.model.AdminCustomerAccount> listCustomers() {
            return List.of();
        }

        @Override
        public List<backend.auth.application.model.AdminSellerAccount> listSellerAccounts(Long sellerId) {
            return List.of();
        }

        @Override
        public void setAccountEnabled(Long accountId, boolean enabled) {
        }

        @Override
        public void updateSellerStaffStore(Long accountId, Long storeId) {
        }

        @Override
        public void updatePasswordHash(String email, String passwordHash) {
            Account existing = byEmail.get(email.toLowerCase());
            if (existing == null) {
                throw new AuthException("Khong tim thay tai khoan");
            }
            byEmail.put(existing.email(), new Account(
                    existing.id(),
                    existing.email(),
                    passwordHash,
                    existing.fullName(),
                    existing.role(),
                    existing.enabled()
            ));
        }

        Account save(Account account) {
            Account saved = new Account(
                    account.id() == null ? ids.getAndIncrement() : account.id(),
                    account.email().toLowerCase(),
                    account.passwordHash(),
                    account.fullName(),
                    account.role(),
                    account.enabled()
            );
            byEmail.put(saved.email(), saved);
            return saved;
        }
    }

    private static final class FakeOtpPort implements RegisterOtpPort {
        private final Map<String, RegisterOtpChallenge> byEmail = new HashMap<>();

        @Override
        public void save(RegisterOtpChallenge challenge) {
            byEmail.put(challenge.email().toLowerCase(), challenge);
        }

        @Override
        public Optional<RegisterOtpChallenge> findByEmail(String email) {
            return Optional.ofNullable(byEmail.get(email.toLowerCase()));
        }

        @Override
        public Optional<RegisterOtpChallenge> findByPhone(String phone) {
            return byEmail.values().stream().filter(item -> item.phone().equals(phone)).findFirst();
        }

        @Override
        public void deleteByEmail(String email) {
            byEmail.remove(email.toLowerCase());
        }
    }

    private static final class FakePasswordResetOtpPort implements PasswordResetOtpPort {
        private final Map<String, PasswordResetChallenge> byEmail = new HashMap<>();

        @Override
        public void save(PasswordResetChallenge challenge) {
            byEmail.put(challenge.email().toLowerCase(), challenge);
        }

        @Override
        public Optional<PasswordResetChallenge> findByEmail(String email) {
            return Optional.ofNullable(byEmail.get(email.toLowerCase()));
        }

        @Override
        public void deleteByEmail(String email) {
            byEmail.remove(email.toLowerCase());
        }
    }

    private static final class FakeMailPort implements AuthMailPort {
        String lastEmail;
        String lastCode;
        String lastResetCode;

        @Override
        public void sendRegisterOtp(String toEmail, String fullName, String code) {
            lastEmail = toEmail;
            lastCode = code;
        }

        @Override
        public void sendPasswordResetOtp(String toEmail, String fullName, String code) {
            lastEmail = toEmail;
            lastResetCode = code;
        }
    }

    private static final class FakeSecurityPort implements AuthSecurityPort {
        boolean failAuthenticate;

        @Override
        public void authenticate(String email, String password) {
            if (failAuthenticate) {
                throw new BadCredentialsException("bad");
            }
        }

        @Override
        public String encodePassword(String rawPassword) {
            return "encoded-" + rawPassword;
        }

        @Override
        public boolean matchesPassword(String rawPassword, String encodedPassword) {
            return encodedPassword.equals("encoded-" + rawPassword);
        }

        @Override
        public String generateAccessToken(Account account) {
            return "access-" + account.email();
        }

        @Override
        public String generateRefreshToken(Account account) {
            return "refresh-" + account.email();
        }

        @Override
        public String rotateRefreshToken(Account account, String currentRefreshToken) {
            return "rotated-" + account.email();
        }

        @Override
        public String extractUsername(String token) {
            return token.replace("refresh-", "");
        }

        @Override
        public boolean isRefreshTokenValid(String token, Account account) {
            return token.contains(account.email());
        }

        @Override
        public void revokeToken(String token) {
        }

        @Override
        public boolean isTokenRevoked(String token) {
            return false;
        }
    }
}
