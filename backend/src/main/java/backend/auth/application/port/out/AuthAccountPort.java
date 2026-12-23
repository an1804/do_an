package backend.auth.application.port.out;

import backend.auth.application.model.AdminCustomerAccount;
import backend.auth.application.model.AdminSellerAccount;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;

import java.util.List;
import java.util.Optional;

public interface AuthAccountPort {
    boolean existsByEmail(String email);

    boolean existsCustomerByPhone(String phone);

    Optional<Account> loadByEmail(String email);

    Optional<Account> loadByCustomerPhone(String phone);

    Optional<String> findCustomerPhoneByEmail(String email);

    Account saveCustomer(Account account, String phone);

    Account saveAccount(Account account, Role role, String shopName);

    Account saveSellerStaffAccount(Account account, Long sellerId, SellerStaffRole staffRole, String employeeCode);

    boolean existsSellerStaffByEmployeeCode(String employeeCode);

    void ensureSellerStaff(Long sellerId, Long accountId, SellerStaffRole staffRole);

    Optional<SellerMembership> findSellerMembershipByEmail(String email);

    Optional<Long> findOwnedSellerIdByEmail(String email);

    List<SellerMembership> listSellerStaff(Long sellerId);

    List<AdminCustomerAccount> listCustomers();

    List<AdminSellerAccount> listSellerAccounts(Long sellerId);

    void setAccountEnabled(Long accountId, boolean enabled);

    void updateSellerStaffStore(Long accountId, Long storeId);

    void updatePasswordHash(String email, String passwordHash);
}
