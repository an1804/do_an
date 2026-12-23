package backend.auth.adapter.out.persistence;

import backend.auth.adapter.out.persistence.entity.AccountEntity;
import backend.auth.adapter.out.persistence.entity.CustomerEntity;
import backend.auth.adapter.out.persistence.entity.SellerEntity;
import backend.auth.adapter.out.persistence.entity.SellerStaffEntity;
import backend.auth.adapter.out.persistence.repository.AccountJpaRepository;
import backend.auth.adapter.out.persistence.repository.CustomerJpaRepository;
import backend.auth.adapter.out.persistence.repository.SellerJpaRepository;
import backend.auth.adapter.out.persistence.repository.SellerStaffJpaRepository;
import backend.auth.application.model.AdminCustomerAccount;
import backend.auth.application.model.AdminSellerAccount;
import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.shared.exception.AuthException;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Component
@Transactional(readOnly = true)
public class AuthPersistenceAdapter implements AuthAccountPort {

    private final AccountJpaRepository accountJpaRepository;
    private final CustomerJpaRepository customerJpaRepository;
    private final SellerJpaRepository sellerJpaRepository;
    private final SellerStaffJpaRepository sellerStaffJpaRepository;

    public AuthPersistenceAdapter(
            AccountJpaRepository accountJpaRepository,
            CustomerJpaRepository customerJpaRepository,
            SellerJpaRepository sellerJpaRepository,
            SellerStaffJpaRepository sellerStaffJpaRepository
    ) {
        this.accountJpaRepository = accountJpaRepository;
        this.customerJpaRepository = customerJpaRepository;
        this.sellerJpaRepository = sellerJpaRepository;
        this.sellerStaffJpaRepository = sellerStaffJpaRepository;
    }

    @Override
    public boolean existsByEmail(String email) {
        return accountJpaRepository.existsByEmailIgnoreCase(email);
    }

    @Override
    public boolean existsCustomerByPhone(String phone) {
        return customerJpaRepository.existsByPhone(phone);
    }

    @Override
    public Optional<Account> loadByEmail(String email) {
        return accountJpaRepository.findByEmailIgnoreCase(email).map(AccountPersistenceMapper::toDomain);
    }

    @Override
    public Optional<Account> loadByCustomerPhone(String phone) {
        return customerJpaRepository.findByPhoneWithAccount(phone).map(customer -> AccountPersistenceMapper.toDomain(customer.getAccount()));
    }

    @Override
    public Optional<String> findCustomerPhoneByEmail(String email) {
        return customerJpaRepository.findByAccount_EmailIgnoreCase(email).map(CustomerEntity::getPhone);
    }

    @Override
    @Transactional
    public Account saveCustomer(Account account, String phone) {
        AccountEntity saved = accountJpaRepository.save(AccountPersistenceMapper.toNewEntity(account));
        CustomerEntity customer = new CustomerEntity();
        customer.setAccount(saved);
        customer.setPhone(phone);
        customerJpaRepository.save(customer);
        return AccountPersistenceMapper.toDomain(saved);
    }

    @Override
    @Transactional
    public Account saveAccount(Account account, Role role, String shopName) {
        AccountEntity entity = AccountPersistenceMapper.toNewEntity(account);
        entity.setRole(role);
        AccountEntity saved = accountJpaRepository.save(entity);
        if (role == Role.SELLER) {
            SellerEntity seller = new SellerEntity();
            seller.setAccount(saved);
            seller.setShopName(shopName == null || shopName.isBlank() ? "TechStore Shop" : shopName);
            SellerEntity savedSeller = sellerJpaRepository.save(seller);
            linkStaff(savedSeller, saved, SellerStaffRole.OWNER, null);
        }
        return AccountPersistenceMapper.toDomain(saved);
    }

    @Override
    @Transactional
    public Account saveSellerStaffAccount(Account account, Long sellerId, SellerStaffRole staffRole, String employeeCode) {
        SellerEntity seller = sellerJpaRepository.findById(sellerId)
                .orElseThrow(() -> new AuthException("Khong tim thay cua hang"));
        AccountEntity entity = AccountPersistenceMapper.toNewEntity(account);
        entity.setRole(Role.SELLER);
        AccountEntity saved = accountJpaRepository.save(entity);
        linkStaff(seller, saved, staffRole == null ? SellerStaffRole.STAFF : staffRole, employeeCode);
        return AccountPersistenceMapper.toDomain(saved);
    }

    @Override
    public boolean existsSellerStaffByEmployeeCode(String employeeCode) {
        if (employeeCode == null || employeeCode.isBlank()) {
            return false;
        }
        return sellerStaffJpaRepository.existsByEmployeeCodeIgnoreCase(employeeCode.trim());
    }

    @Override
    @Transactional
    public void ensureSellerStaff(Long sellerId, Long accountId, SellerStaffRole staffRole) {
        if (sellerStaffJpaRepository.existsBySeller_IdAndAccount_Id(sellerId, accountId)) {
            return;
        }
        SellerEntity seller = sellerJpaRepository.findById(sellerId)
                .orElseThrow(() -> new AuthException("Khong tim thay cua hang"));
        AccountEntity account = accountJpaRepository.findById(accountId)
                .orElseThrow(() -> new AuthException("Khong tim thay tai khoan"));
        linkStaff(seller, account, staffRole == null ? SellerStaffRole.STAFF : staffRole, null);
    }

    @Override
    public Optional<SellerMembership> findSellerMembershipByEmail(String email) {
        return sellerStaffJpaRepository.findByAccountEmail(email).map(this::toMembership)
                .or(() -> sellerJpaRepository.findByAccountEmailFetch(email).map(seller -> new SellerMembership(
                        seller.getId(),
                        seller.getShopName(),
                        SellerStaffRole.OWNER,
                        seller.getAccount().getEmail(),
                        seller.getAccount().getFullName()
                )));
    }

    @Override
    public Optional<Long> findOwnedSellerIdByEmail(String email) {
        return sellerJpaRepository.findByAccountEmailFetch(email).map(SellerEntity::getId);
    }

    @Override
    public List<SellerMembership> listSellerStaff(Long sellerId) {
        return sellerStaffJpaRepository.findBySellerId(sellerId).stream()
                .map(this::toMembership)
                .toList();
    }

    @Override
    public List<AdminCustomerAccount> listCustomers() {
        return customerJpaRepository.findAllByAccountRole(Role.CUSTOMER).stream()
                .map(c -> new AdminCustomerAccount(
                        c.getAccount().getId(),
                        c.getAccount().getEmail(),
                        c.getAccount().getFullName(),
                        c.getPhone() == null ? "" : c.getPhone(),
                        c.getAccount().isEnabled(),
                        c.getLoyaltyPoints(),
                        c.getMembershipTierCode() == null ? "STANDARD" : c.getMembershipTierCode(),
                        c.getLifetimeSpent(),
                        c.isTierManualLocked()
                ))
                .toList();
    }

    @Override
    public List<AdminSellerAccount> listSellerAccounts(Long sellerId) {
        return sellerStaffJpaRepository.findBySellerId(sellerId).stream()
                .map(s -> new AdminSellerAccount(
                        s.getAccount().getId(),
                        s.getAccount().getEmail(),
                        s.getAccount().getFullName(),
                        s.getStaffRole().name(),
                        s.getSeller().getShopName(),
                        s.getAccount().isEnabled(),
                        s.getStoreId(),
                        s.getEmployeeCode()
                ))
                .toList();
    }

    @Override
    @Transactional
    public void setAccountEnabled(Long accountId, boolean enabled) {
        AccountEntity account = accountJpaRepository.findById(accountId)
                .orElseThrow(() -> new AuthException("Khong tim thay tai khoan"));
        account.setEnabled(enabled);
        accountJpaRepository.save(account);
    }

    @Override
    @Transactional
    public void updateSellerStaffStore(Long accountId, Long storeId) {
        SellerStaffEntity staff = sellerStaffJpaRepository.findByAccount_Id(accountId)
                .orElseThrow(() -> new AuthException("Khong tim thay tai khoan seller"));
        staff.setStoreId(storeId);
        sellerStaffJpaRepository.save(staff);
    }

    @Override
    @Transactional
    public void updatePasswordHash(String email, String passwordHash) {
        AccountEntity entity = accountJpaRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new AuthException("Khong tim thay tai khoan"));
        entity.setPasswordHash(passwordHash);
        accountJpaRepository.save(entity);
    }

    private void linkStaff(SellerEntity seller, AccountEntity account, SellerStaffRole role, String employeeCode) {
        if (sellerStaffJpaRepository.existsByAccount_Id(account.getId())) {
            return;
        }
        SellerStaffEntity staff = new SellerStaffEntity();
        staff.setSeller(seller);
        staff.setAccount(account);
        staff.setStaffRole(role);
        if (employeeCode != null && !employeeCode.isBlank()) {
            staff.setEmployeeCode(employeeCode.trim());
        }
        sellerStaffJpaRepository.save(staff);
    }

    private SellerMembership toMembership(SellerStaffEntity staff) {
        return new SellerMembership(
                staff.getSeller().getId(),
                staff.getSeller().getShopName(),
                staff.getStaffRole(),
                staff.getAccount().getEmail(),
                staff.getAccount().getFullName()
        );
    }
}
