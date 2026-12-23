package backend.catalog.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.in.command.CreateProductCommand;
import backend.catalog.application.port.in.command.UpdateProductCommand;
import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Category;
import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;
import backend.catalog.domain.model.ProductStatus;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockMovement;
import backend.shared.exception.CatalogException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CatalogUseCaseServiceTest {

    private FakeCatalogPort catalogPort;
    private FakeInventoryPort inventoryPort;
    private CatalogUseCaseService useCase;

    @BeforeEach
    void setUp() {
        catalogPort = new FakeCatalogPort();
        inventoryPort = new FakeInventoryPort();
        catalogPort.ensureCategory("phone", "Dien thoai");
        catalogPort.ensureCategory("laptop", "Laptop");
        catalogPort.sellers.put("seller@techstore.local", 7L);
        useCase = new CatalogUseCaseService(
                catalogPort,
                new FakeAuthAccountPort(),
                inventoryPort,
                new backend.flashsale.application.port.in.ResolveLiveFlashPriceUseCase() {
                    @Override
                    public java.util.Optional<Long> priceForProduct(Long productId) {
                        return java.util.Optional.empty();
                    }

                    @Override
                    public java.util.Optional<Long> consumeLive(Long productId, int quantity) {
                        return java.util.Optional.empty();
                    }

                    @Override
                    public void release(Long flashSaleItemId, int quantity) {
                    }
                },
                "seller@techstore.local"
        );
    }

    @Test
    void createPersistsActiveProductForShop() {
        Product created = useCase.create(new CreateProductCommand(
                "iphone-16",
                "iPhone 16",
                "phone",
                20_000_000L,
                22_000_000L,
                "https://example.com/iphone.jpg",
                "Flagship Apple",
                List.of(new ProductSpec("Chip", "A18"))
        ));

        assertEquals("iphone-16", created.slug());
        assertEquals("phone", created.category());
        assertEquals(7L, created.sellerId());
        assertEquals(ProductStatus.ACTIVE, created.status());
        assertEquals(1, created.specs().size());
        assertTrue(inventoryPort.hasVariants(created.id()));
    }

    @Test
    void createPersistsAdminConfiguredStorageVariants() {
        Product created = useCase.create(new CreateProductCommand(
                "iphone-16-pro",
                "iPhone 16 Pro",
                "phone",
                31_990_000L,
                34_990_000L,
                "https://example.com/iphone.jpg",
                "Flagship Apple",
                List.of(new ProductSpec("Chip", "A18 Pro")),
                List.of(
                        new backend.catalog.application.port.in.command.ProductVariantDraft(
                                "256 GB", "#1A1A1A", "Đen", 8, 31_990_000L
                        ),
                        new backend.catalog.application.port.in.command.ProductVariantDraft(
                                "512 GB", "#1A1A1A", "Đen", 5, 36_990_000L
                        )
                )
        ));

        assertEquals(31_990_000L, created.price());
        assertEquals(2, inventoryPort.variantCount(created.id()));
    }

    @Test
    void createRejectsDuplicateSlug() {
        useCase.create(samplePhone());

        CatalogException ex = assertThrows(CatalogException.class, () -> useCase.create(samplePhone()));
        assertEquals("Slug da ton tai", ex.getMessage());
    }

    @Test
    void createRejectsDiscontinuedTvCategory() {
        catalogPort.ensureCategory("tv", "TV (ngung kinh doanh)");

        CatalogException ex = assertThrows(CatalogException.class, () -> useCase.create(new CreateProductCommand(
                "old-tv",
                "TV cu",
                "tv",
                5_000_000L,
                null,
                "https://example.com/tv.jpg",
                "Da ngung",
                List.of()
        )));
        assertTrue(ex.getMessage().contains("ngung kinh doanh"));
    }

    @Test
    void publicListHidesDeletedProducts() {
        Product created = useCase.create(samplePhone());
        useCase.hide(created.id());

        assertTrue(useCase.listPublic("phone", null).isEmpty());
        CatalogException ex = assertThrows(CatalogException.class, () -> useCase.getPublicBySlug("iphone-16"));
        assertEquals("Khong tim thay san pham", ex.getMessage());
    }

    @Test
    void adminCanUpdateExistingProduct() {
        Product created = useCase.create(samplePhone());
        Product updated = useCase.update(new UpdateProductCommand(
                created.id(),
                "iphone-16",
                "iPhone 16 Pro",
                "phone",
                19_000_000L,
                null,
                "https://example.com/iphone.jpg",
                "Flagship Apple",
                List.of()
        ));
        assertEquals("iPhone 16 Pro", updated.name());
        assertEquals(19_000_000L, updated.price());
    }

    private CreateProductCommand samplePhone() {
        return new CreateProductCommand(
                "iphone-16",
                "iPhone 16",
                "phone",
                20_000_000L,
                22_000_000L,
                "https://example.com/iphone.jpg",
                "Flagship Apple",
                List.of()
        );
    }

    private static final class FakeCatalogPort implements CatalogPort {
        private final Map<String, Category> categories = new LinkedHashMap<>();
        private final Map<Long, Product> products = new LinkedHashMap<>();
        private final Map<String, Long> sellers = new LinkedHashMap<>();
        private final AtomicLong ids = new AtomicLong(1);

        @Override
        public List<Category> loadCategories() {
            return List.copyOf(categories.values());
        }

        @Override
        public Optional<Category> loadCategoryBySlug(String slug) {
            return Optional.ofNullable(categories.get(slug));
        }

        @Override
        public void ensureCategory(String slug, String label) {
            categories.putIfAbsent(slug, new Category((long) categories.size() + 1, slug, label));
        }

        @Override
        public Category saveCategory(Category category) {
            Category saved = category.id() == null
                    ? new Category((long) categories.size() + 1, category.slug(), category.label())
                    : category;
            categories.put(saved.slug(), saved);
            return saved;
        }

        @Override
        public void deleteCategory(Long id) {
            categories.values().removeIf(category -> id.equals(category.id()));
        }

        @Override
        public long countProductsByCategoryId(Long categoryId) {
            return products.values().stream()
                    .filter(product -> categories.values().stream()
                            .anyMatch(cat -> categoryId.equals(cat.id()) && cat.slug().equals(product.category())))
                    .count();
        }

        @Override
        public long countProducts() {
            return products.size();
        }

        @Override
        public List<Product> loadPublicProducts(String category, String query) {
            return products.values().stream()
                    .filter(product -> product.status() == ProductStatus.ACTIVE)
                    .filter(product -> category == null || category.equals(product.category()))
                    .filter(product -> query == null || product.name().toLowerCase().contains(query))
                    .toList();
        }

        @Override
        public Optional<Product> loadPublicProductBySlug(String slug) {
            return products.values().stream()
                    .filter(product -> product.slug().equals(slug) && product.status() == ProductStatus.ACTIVE)
                    .findFirst();
        }

        @Override
        public Optional<Product> loadPublicProductById(Long productId) {
            return Optional.ofNullable(products.get(productId))
                    .filter(product -> product.status() == ProductStatus.ACTIVE);
        }

        @Override
        public List<Product> loadPublicProductsByIds(List<Long> productIds) {
            if (productIds == null || productIds.isEmpty()) {
                return List.of();
            }
            return productIds.stream()
                    .map(products::get)
                    .filter(product -> product != null && product.status() == ProductStatus.ACTIVE)
                    .toList();
        }

        @Override
        public List<Product> loadSellerProducts(Long sellerId) {
            return products.values().stream()
                    .filter(product -> sellerId.equals(product.sellerId()))
                    .toList();
        }

        @Override
        public Optional<Product> loadSellerProduct(Long sellerId, Long productId) {
            return Optional.ofNullable(products.get(productId))
                    .filter(product -> sellerId.equals(product.sellerId()));
        }

        @Override
        public Optional<Product> loadProductById(Long productId) {
            return Optional.ofNullable(products.get(productId));
        }

        @Override
        public boolean existsSlug(String slug) {
            return products.values().stream().anyMatch(product -> product.slug().equals(slug));
        }

        @Override
        public boolean existsSlugForOther(String slug, Long productId) {
            return products.values().stream()
                    .anyMatch(product -> product.slug().equals(slug) && !product.id().equals(productId));
        }

        @Override
        public Optional<Long> findSellerIdByEmail(String email) {
            return Optional.ofNullable(sellers.get(email));
        }

        @Override
        public Product saveNew(Product product) {
            Product saved = copy(ids.getAndIncrement(), product);
            products.put(saved.id(), saved);
            return saved;
        }

        @Override
        public Product saveExisting(Product product) {
            products.put(product.id(), product);
            return product;
        }

        @Override
        public void updateStatus(Long productId, ProductStatus status) {
            Product current = products.get(productId);
            products.put(productId, new Product(
                    current.id(),
                    current.slug(),
                    current.name(),
                    current.category(),
                    current.sellerId(),
                    current.price(),
                    current.originalPrice(),
                    current.image(),
                    current.shortDescription(),
                    status,
                    current.specs()
            ));
        }

        private Product copy(Long id, Product product) {
            return new Product(
                    id,
                    product.slug(),
                    product.name(),
                    product.category(),
                    product.sellerId(),
                    product.price(),
                    product.originalPrice(),
                    product.image(),
                    product.shortDescription(),
                    product.status(),
                    product.specs() == null ? List.of() : new ArrayList<>(product.specs())
            );
        }
    }

    private static final class FakeAuthAccountPort implements AuthAccountPort {
        @Override
        public boolean existsByEmail(String email) {
            return false;
        }

        @Override
        public boolean existsCustomerByPhone(String phone) {
            return false;
        }

        @Override
        public Optional<Account> loadByEmail(String email) {
            return Optional.empty();
        }

        @Override
        public Optional<Account> loadByCustomerPhone(String phone) {
            return Optional.empty();
        }

        @Override
        public Optional<String> findCustomerPhoneByEmail(String email) {
            return Optional.empty();
        }

        @Override
        public Account saveCustomer(Account account, String phone) {
            return account;
        }

        @Override
        public Account saveAccount(Account account, Role role, String shopName) {
            return account;
        }

        @Override
        public Account saveSellerStaffAccount(Account account, Long sellerId, SellerStaffRole staffRole, String employeeCode) {
            return account;
        }

        @Override
        public boolean existsSellerStaffByEmployeeCode(String employeeCode) {
            return false;
        }

        @Override
        public void ensureSellerStaff(Long sellerId, Long accountId, SellerStaffRole staffRole) {
        }

        @Override
        public Optional<SellerMembership> findSellerMembershipByEmail(String email) {
            if ("seller@techstore.local".equalsIgnoreCase(email)) {
                return Optional.of(new SellerMembership(7L, "TechStore Official", SellerStaffRole.OWNER, email, "Owner"));
            }
            return Optional.empty();
        }

        @Override
        public Optional<Long> findOwnedSellerIdByEmail(String email) {
            return Optional.empty();
        }

        @Override
        public List<SellerMembership> listSellerStaff(Long sellerId) {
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
        public void updatePasswordHash(String email, String passwordHash) {
        }

        public void updateSellerStaffStore(Long accountId, Long storeId) {
        }
    }

    private static final class FakeInventoryPort implements InventoryPort {
        private final Map<Long, Integer> variantCounts = new LinkedHashMap<>();

        @Override
        public List<ProductVariant> searchSellerVariants(Long sellerId, String query, boolean lowStockOnly) {
            return List.of();
        }

        @Override
        public Optional<ProductVariant> findSellerVariant(Long sellerId, Long variantId) {
            return Optional.empty();
        }

        @Override
        public ProductVariant updateStock(Long variantId, int stock, String actorEmail, String note) {
            throw new UnsupportedOperationException();
        }

        @Override
        public boolean decrementStock(
                Long variantId,
                int quantity,
                String actorEmail,
                String changeType,
                String referenceCode
        ) {
            return false;
        }

        @Override
        public boolean incrementStock(
                Long variantId,
                int quantity,
                String actorEmail,
                String changeType,
                String referenceCode
        ) {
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
        public ProductVariant findOrCreateVariant(
                Long productId,
                String storage,
                String color,
                String colorName,
                long unitPrice,
                int initialStock
        ) {
            throw new UnsupportedOperationException();
        }

        @Override
        public void saveVariant(Long productId, String storage, String color, String colorName, int stock, long unitPrice) {
            variantCounts.merge(productId, 1, Integer::sum);
        }

        @Override
        public void syncVariants(Long productId, List<InventoryPort.VariantDraft> drafts) {
            variantCounts.put(productId, drafts == null ? 0 : drafts.size());
        }

        @Override
        public boolean hasVariants(Long productId) {
            return variantCounts.getOrDefault(productId, 0) > 0;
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

        int variantCount(Long productId) {
            return variantCounts.getOrDefault(productId, 0);
        }
    }
}
