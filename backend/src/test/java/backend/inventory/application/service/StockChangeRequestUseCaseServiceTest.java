package backend.inventory.application.service;

import backend.auth.application.model.AdminCustomerAccount;
import backend.auth.application.model.AdminSellerAccount;
import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Category;
import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductStatus;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.application.port.out.StockChangeRequestPort;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockChangeRequest;
import backend.inventory.domain.model.StockChangeRequestStatus;
import backend.inventory.domain.model.StockMovement;
import backend.shared.exception.CatalogException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class StockChangeRequestUseCaseServiceTest {

    private FakeInventoryPort inventoryPort;
    private FakeStockChangeRequestPort requestPort;
    private StockChangeRequestUseCaseService useCase;

    @BeforeEach
    void setUp() {
        inventoryPort = new FakeInventoryPort();
        requestPort = new FakeStockChangeRequestPort(inventoryPort);
        inventoryPort.variant = variant(10);
        useCase = new StockChangeRequestUseCaseService(
                inventoryPort,
                requestPort,
                new FakeCatalogPort(),
                new FakeAuthAccountPort(),
                "seller@techstore.local"
        );
    }

    @Test
    void sellerRequestDoesNotChangeStockUntilAdminApproves() {
        StockChangeRequest created = useCase.create("staff@techstore.local", 21L, 20);

        assertEquals(StockChangeRequestStatus.PENDING, created.status());
        assertEquals(10, inventoryPort.variant.stock());
        assertEquals(10, created.stockBefore());
        assertEquals(20, created.requestedStock());

        inventoryPort.variant = variant(8);
        StockChangeRequest approved = useCase.approve("admin@techstore.local", created.id(), null);

        assertEquals(StockChangeRequestStatus.APPROVED, approved.status());
        assertEquals(18, inventoryPort.variant.stock());
    }

    @Test
    void rejectLeavesStockUnchanged() {
        StockChangeRequest created = useCase.create("staff@techstore.local", 21L, 4);
        StockChangeRequest rejected = useCase.reject("admin@techstore.local", created.id(), "Sai so lieu");

        assertEquals(StockChangeRequestStatus.REJECTED, rejected.status());
        assertEquals(10, inventoryPort.variant.stock());
    }

    @Test
    void secondPendingRequestForSameVariantIsRejected() {
        useCase.create("staff@techstore.local", 21L, 12);
        CatalogException error = assertThrows(
                CatalogException.class,
                () -> useCase.create("seller@techstore.local", 21L, 15)
        );
        assertEquals("Bien the dang co yeu cau ton kho cho duyet", error.getMessage());
        assertEquals(10, inventoryPort.variant.stock());
    }

    @Test
    void sellerCannotApproveThroughDirectStockWrite() {
        InventoryUseCaseService inventoryUseCase = new InventoryUseCaseService(
                inventoryPort,
                requestPort,
                new FakeCatalogPort(),
                new FakeAuthAccountPort(),
                "seller@techstore.local"
        );
        CatalogException error = assertThrows(
                CatalogException.class,
                () -> inventoryUseCase.updateStock("staff@techstore.local", 21L, 99)
        );
        assertTrue(error.getMessage().contains("Admin duyet"));
        assertEquals(10, inventoryPort.variant.stock());
    }

    private static ProductVariant variant(int stock) {
        return new ProductVariant(21L, 3L, "iPhone 16", "iphone-16", "", "phone", "128GB", "#1A1A1A", "Den", stock, 20_000_000L, null, null);
    }

    private static final class FakeInventoryPort implements InventoryPort {
        private ProductVariant variant;

        @Override
        public List<ProductVariant> searchSellerVariants(Long sellerId, String query, boolean lowStockOnly) {
            return List.of(variant);
        }

        @Override
        public Optional<ProductVariant> findSellerVariant(Long sellerId, Long variantId) {
            return variant != null && variant.id().equals(variantId) ? Optional.of(variant) : Optional.empty();
        }

        @Override
        public ProductVariant updateStock(Long variantId, int stock, String actorEmail, String note) {
            variant = variant(stock);
            return variant;
        }

        @Override
        public boolean decrementStock(Long variantId, int quantity, String actorEmail, String changeType, String referenceCode) {
            return false;
        }

        @Override
        public boolean incrementStock(Long variantId, int quantity, String actorEmail, String changeType, String referenceCode) {
            return false;
        }

        @Override
        public List<StockMovement> listStockMovements(Long sellerId, Long variantId, int limit) {
            return List.of();
        }

        @Override
        public Optional<ProductVariant> findByProductVariant(Long productId, String storage, String color) {
            return Optional.empty();
        }

        @Override
        public List<ProductVariant> findByProductId(Long productId) {
            return List.of();
        }

        @Override
        public List<ProductVariant> findAllByProductId(Long productId) {
            return List.of();
        }

        @Override
        public List<ProductVariant> findByProductIds(List<Long> productIds) {
            return List.of();
        }

        @Override
        public ProductVariant findOrCreateVariant(Long productId, String storage, String color, String colorName, long unitPrice, int initialStock) {
            throw new UnsupportedOperationException();
        }

        @Override
        public void saveVariant(Long productId, String storage, String color, String colorName, int stock, long unitPrice) {
        }

        @Override
        public void syncVariants(Long productId, List<VariantDraft> drafts) {
        }

        @Override
        public boolean hasVariants(Long productId) {
            return true;
        }

        @Override
        public long countLowStock(Long sellerId) {
            return 0;
        }

        @Override
        public List<Long> listProductIdsWithoutVariants() {
            return List.of();
        }

        @Override
        public boolean updateStorage(Long variantId, String storage) {
            return false;
        }
    }

    private static final class FakeStockChangeRequestPort implements StockChangeRequestPort {
        private final FakeInventoryPort inventoryPort;
        private final List<StockChangeRequest> rows = new ArrayList<>();
        private final AtomicLong ids = new AtomicLong(1);

        private FakeStockChangeRequestPort(FakeInventoryPort inventoryPort) {
            this.inventoryPort = inventoryPort;
        }

        @Override
        public StockChangeRequest createPending(Long sellerId, Long variantId, String requestedByEmail, int stockBefore, int requestedStock, int quantityDelta) {
            StockChangeRequest created = request(
                    ids.getAndIncrement(),
                    sellerId,
                    variantId,
                    requestedByEmail,
                    stockBefore,
                    requestedStock,
                    quantityDelta,
                    StockChangeRequestStatus.PENDING,
                    null,
                    null
            );
            rows.add(created);
            return created;
        }

        @Override
        public Optional<StockChangeRequest> findById(Long sellerId, Long requestId) {
            return rows.stream()
                    .filter(row -> row.sellerId().equals(sellerId) && row.id().equals(requestId))
                    .findFirst()
                    .map(this::withCurrentStock);
        }

        @Override
        public Optional<StockChangeRequest> findPendingByVariant(Long sellerId, Long variantId) {
            return rows.stream()
                    .filter(row -> row.sellerId().equals(sellerId) && row.variantId().equals(variantId) && row.status().isPending())
                    .findFirst();
        }

        @Override
        public List<StockChangeRequest> listBySeller(Long sellerId, StockChangeRequestStatus status, int limit) {
            return rows.stream()
                    .filter(row -> row.sellerId().equals(sellerId) && (status == null || row.status() == status))
                    .map(this::withCurrentStock)
                    .toList();
        }

        @Override
        public StockChangeRequest markReviewed(Long requestId, StockChangeRequestStatus status, String reviewedByEmail, String reviewNote) {
            for (int i = 0; i < rows.size(); i++) {
                StockChangeRequest row = rows.get(i);
                if (row.id().equals(requestId)) {
                    StockChangeRequest updated = request(
                            row.id(),
                            row.sellerId(),
                            row.variantId(),
                            row.requestedByEmail(),
                            row.stockBefore(),
                            row.requestedStock(),
                            row.quantityDelta(),
                            status,
                            reviewedByEmail,
                            reviewNote
                    );
                    rows.set(i, updated);
                    return withCurrentStock(updated);
                }
            }
            throw new CatalogException(org.springframework.http.HttpStatus.NOT_FOUND, "Khong tim thay yeu cau ton kho");
        }

        @Override
        public int cancelPendingForVariant(Long sellerId, Long variantId, String reviewedByEmail, String reviewNote) {
            int count = 0;
            for (StockChangeRequest row : List.copyOf(rows)) {
                if (row.sellerId().equals(sellerId) && row.variantId().equals(variantId) && row.status().isPending()) {
                    markReviewed(row.id(), StockChangeRequestStatus.CANCELLED, reviewedByEmail, reviewNote);
                    count++;
                }
            }
            return count;
        }

        private StockChangeRequest withCurrentStock(StockChangeRequest row) {
            return new StockChangeRequest(
                    row.id(),
                    row.variantId(),
                    row.sellerId(),
                    row.productId(),
                    row.productName(),
                    row.productSlug(),
                    row.category(),
                    row.storage(),
                    row.color(),
                    row.colorName(),
                    row.requestedByEmail(),
                    row.stockBefore(),
                    row.requestedStock(),
                    row.quantityDelta(),
                    inventoryPort.variant.stock(),
                    row.status(),
                    row.reviewedByEmail(),
                    row.reviewedAt(),
                    row.reviewNote(),
                    row.createdAt()
            );
        }

        private StockChangeRequest request(
                Long id,
                Long sellerId,
                Long variantId,
                String requestedByEmail,
                int stockBefore,
                int requestedStock,
                int quantityDelta,
                StockChangeRequestStatus status,
                String reviewedByEmail,
                String reviewNote
        ) {
            return new StockChangeRequest(
                    id,
                    variantId,
                    sellerId,
                    3L,
                    "iPhone 16",
                    "iphone-16",
                    "phone",
                    "128GB",
                    "#1A1A1A",
                    "Den",
                    requestedByEmail,
                    stockBefore,
                    requestedStock,
                    quantityDelta,
                    inventoryPort.variant.stock(),
                    status,
                    reviewedByEmail,
                    reviewedByEmail == null ? null : Instant.now(),
                    reviewNote,
                    Instant.now()
            );
        }
    }

    private static final class FakeCatalogPort implements CatalogPort {
        @Override public List<Category> loadCategories() { return List.of(); }
        @Override public Optional<Category> loadCategoryBySlug(String slug) { return Optional.empty(); }
        @Override public void ensureCategory(String slug, String label) { }
        @Override public Category saveCategory(Category category) { return category; }
        @Override public void deleteCategory(Long id) { }
        @Override public long countProductsByCategoryId(Long categoryId) { return 0; }
        @Override public long countProducts() { return 0; }
        @Override public List<Product> loadPublicProducts(String category, String query) { return List.of(); }
        @Override public Optional<Product> loadPublicProductBySlug(String slug) { return Optional.empty(); }
        @Override public Optional<Product> loadPublicProductById(Long productId) { return Optional.empty(); }
        @Override public List<Product> loadPublicProductsByIds(List<Long> productIds) { return List.of(); }
        @Override public List<Product> loadSellerProducts(Long sellerId) { return List.of(); }
        @Override public Optional<Product> loadSellerProduct(Long sellerId, Long productId) { return Optional.empty(); }
        @Override public Optional<Product> loadProductById(Long productId) { return Optional.empty(); }
        @Override public boolean existsSlug(String slug) { return false; }
        @Override public boolean existsSlugForOther(String slug, Long productId) { return false; }
        @Override public Optional<Long> findSellerIdByEmail(String email) {
            return "seller@techstore.local".equalsIgnoreCase(email) ? Optional.of(7L) : Optional.empty();
        }
        @Override public Product saveNew(Product product) { return product; }
        @Override public Product saveExisting(Product product) { return product; }
        @Override public void updateStatus(Long productId, ProductStatus status) { }
    }

    private static final class FakeAuthAccountPort implements AuthAccountPort {
        @Override public boolean existsByEmail(String email) { return false; }
        @Override public boolean existsCustomerByPhone(String phone) { return false; }
        @Override public Optional<Account> loadByEmail(String email) { return Optional.empty(); }
        @Override public Optional<Account> loadByCustomerPhone(String phone) { return Optional.empty(); }
        @Override public Optional<String> findCustomerPhoneByEmail(String email) { return Optional.empty(); }
        @Override public Account saveCustomer(Account account, String phone) { return account; }
        @Override public Account saveAccount(Account account, Role role, String shopName) { return account; }
        @Override public Account saveSellerStaffAccount(Account account, Long sellerId, SellerStaffRole staffRole, String employeeCode) { return account; }
        @Override public boolean existsSellerStaffByEmployeeCode(String employeeCode) { return false; }
        @Override public void ensureSellerStaff(Long sellerId, Long accountId, SellerStaffRole staffRole) { }
        @Override public Optional<SellerMembership> findSellerMembershipByEmail(String email) {
            if ("staff@techstore.local".equalsIgnoreCase(email) || "seller@techstore.local".equalsIgnoreCase(email)) {
                return Optional.of(new SellerMembership(7L, "Shop", SellerStaffRole.STAFF, email.toLowerCase(), "Staff"));
            }
            return Optional.empty();
        }
        @Override public Optional<Long> findOwnedSellerIdByEmail(String email) { return Optional.empty(); }
        @Override public List<SellerMembership> listSellerStaff(Long sellerId) { return List.of(); }
        @Override public List<AdminCustomerAccount> listCustomers() { return List.of(); }
        @Override public List<AdminSellerAccount> listSellerAccounts(Long sellerId) { return List.of(); }
        @Override public void setAccountEnabled(Long accountId, boolean enabled) { }
        @Override public void updateSellerStaffStore(Long accountId, Long storeId) { }
        @Override public void updatePasswordHash(String email, String passwordHash) { }
    }
}
