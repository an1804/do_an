package backend.catalog.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.in.CreateCategoryUseCase;
import backend.catalog.application.port.in.CreateProductUseCase;
import backend.catalog.application.port.in.DeleteCategoryUseCase;
import backend.catalog.application.port.in.query.GetPublicProductUseCase;
import backend.catalog.application.port.in.HideProductUseCase;
import backend.catalog.application.port.in.query.ListAdminProductsUseCase;
import backend.catalog.application.port.in.query.ListCategoriesUseCase;
import backend.catalog.application.port.in.query.ListPublicProductsUseCase;
import backend.catalog.application.port.in.query.ListSellerProductsUseCase;
import backend.catalog.application.port.in.UpdateCategoryUseCase;
import backend.catalog.application.port.in.UpdateProductUseCase;
import backend.catalog.application.port.in.command.CreateProductCommand;
import backend.catalog.application.port.in.command.ProductVariantDraft;
import backend.catalog.application.port.in.command.UpdateProductCommand;
import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Category;
import backend.catalog.domain.model.Product;
import backend.catalog.domain.model.ProductSpec;
import backend.catalog.domain.model.ProductStatus;
import backend.catalog.domain.service.ProductCatalogPolicy;
import backend.flashsale.application.port.in.ResolveLiveFlashPriceUseCase;
import backend.inventory.application.port.out.InventoryPort;
import backend.shared.exception.CatalogException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class CatalogUseCaseService implements
        ListPublicProductsUseCase,
        GetPublicProductUseCase,
        ListCategoriesUseCase,
        ListSellerProductsUseCase,
        ListAdminProductsUseCase,
        CreateProductUseCase,
        UpdateProductUseCase,
        HideProductUseCase,
        CreateCategoryUseCase,
        UpdateCategoryUseCase,
        DeleteCategoryUseCase {

    private final CatalogPort catalogPort;
    private final AuthAccountPort authAccountPort;
    private final InventoryPort inventoryPort;
    private final ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase;
    private final String shopOwnerEmail;

    public CatalogUseCaseService(
            CatalogPort catalogPort,
            AuthAccountPort authAccountPort,
            InventoryPort inventoryPort,
            ResolveLiveFlashPriceUseCase resolveLiveFlashPriceUseCase,
            @Value("${app.seed.seller-email}") String shopOwnerEmail
    ) {
        this.catalogPort = catalogPort;
        this.authAccountPort = authAccountPort;
        this.inventoryPort = inventoryPort;
        this.resolveLiveFlashPriceUseCase = resolveLiveFlashPriceUseCase;
        this.shopOwnerEmail = shopOwnerEmail;
    }

    @Override
    public List<Product> listPublic(String category, String query) {
        String normalizedCategory = blankToNull(category);
        if (normalizedCategory != null) {
            catalogPort.loadCategoryBySlug(normalizedCategory)
                    .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc khong hop le"));
        }
        return catalogPort.loadPublicProducts(normalizedCategory, blankToNull(query)).stream()
                .map(this::applyLiveFlashPrice)
                .toList();
    }

    @Override
    public Product getPublicBySlug(String slug) {
        Product product = catalogPort.loadPublicProductBySlug(required(slug, "Slug khong duoc de trong"))
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        return applyLiveFlashPrice(product);
    }

    private Product applyLiveFlashPrice(Product product) {
        if (product == null || product.id() == null) {
            return product;
        }
        return resolveLiveFlashPriceUseCase.priceForProduct(product.id())
                .map(flash -> {
                    long original = product.originalPrice() != null && product.originalPrice() > product.price()
                            ? product.originalPrice()
                            : product.price();
                    if (original <= flash) {
                        original = Math.max(flash + 1, product.price());
                    }
                    return new Product(
                            product.id(),
                            product.slug(),
                            product.name(),
                            product.category(),
                            product.sellerId(),
                            flash,
                            original,
                            product.image(),
                            product.shortDescription(),
                            product.status(),
                            product.specs()
                    );
                })
                .orElse(product);
    }

    @Override
    public List<Category> listCategories() {
        return catalogPort.loadCategories();
    }

    @Override
    @Transactional
    public Category create(String slug, String label) {
        String normalizedSlug = normalizeCategorySlug(slug);
        String normalizedLabel = required(label, "Ten danh muc khong duoc de trong").trim();
        if (catalogPort.loadCategoryBySlug(normalizedSlug).isPresent()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug danh muc da ton tai");
        }
        return catalogPort.saveCategory(new Category(null, normalizedSlug, normalizedLabel));
    }

    @Override
    @Transactional
    public Category update(Long id, String slug, String label) {
        Category existing = catalogPort.loadCategories().stream()
                .filter(c -> id != null && id.equals(c.id()))
                .findFirst()
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay danh muc"));
        String normalizedSlug = normalizeCategorySlug(slug);
        String normalizedLabel = required(label, "Ten danh muc khong duoc de trong").trim();
        catalogPort.loadCategoryBySlug(normalizedSlug).ifPresent(other -> {
            if (!other.id().equals(id)) {
                throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug danh muc da ton tai");
            }
        });
        return catalogPort.saveCategory(new Category(existing.id(), normalizedSlug, normalizedLabel));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Category existing = catalogPort.loadCategories().stream()
                .filter(c -> id != null && id.equals(c.id()))
                .findFirst()
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay danh muc"));
        if (catalogPort.countProductsByCategoryId(existing.id()) > 0) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Khong the xoa danh muc dang co san pham");
        }
        catalogPort.deleteCategory(existing.id());
    }

    private String normalizeCategorySlug(String slug) {
        String value = required(slug, "Slug danh muc khong duoc de trong").trim().toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9-]", "-")
                .replaceAll("-{2,}", "-")
                .replaceAll("^-|-$", "");
        if (value.isBlank() || value.length() > 32) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug danh muc khong hop le");
        }
        return value;
    }

    @Override
    public List<Product> listMine(String sellerEmail) {
        return catalogPort.loadSellerProducts(requireSellerId(sellerEmail));
    }

    @Override
    public List<Product> listAll() {
        return catalogPort.loadSellerProducts(requireShopSellerId());
    }

    @Override
    @Transactional
    public Product create(CreateProductCommand command) {
        Long sellerId = requireShopSellerId();
        String slug = normalizeSlug(command.slug());
        if (catalogPort.existsSlug(slug)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug da ton tai");
        }
        String category = requireCategory(command.category());
        if (isDiscontinuedCategory(category)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc TV da ngung kinh doanh — khong them san pham moi");
        }
        Product product = new Product(
                null,
                slug,
                required(command.name(), "Ten san pham khong duoc de trong"),
                category,
                sellerId,
                requirePrice(command.price()),
                ProductCatalogPolicy.normalizeOriginalPrice(command.originalPrice()),
                required(command.image(), "Anh san pham khong duoc de trong"),
                required(command.shortDescription(), "Mo ta ngan khong duoc de trong"),
                ProductStatus.ACTIVE,
                normalizeSpecs(command.specs())
        );
        Product saved = catalogPort.saveNew(product);
        saved = applyVariants(saved, command.variants(), true);
        return saved;
    }

    private static String defaultStorageFor(Product product) {
        if (product.specs() == null) {
            return "Standard";
        }
        return product.specs().stream()
                .filter(spec -> spec.label() != null
                        && (spec.label().contains("ROM") || spec.label().contains("SSD") || spec.label().contains("Dung lượng")))
                .map(spec -> {
                    String value = spec.value() == null ? "" : spec.value();
                    var match = java.util.regex.Pattern
                            .compile("(\\d+)\\s*(GB|TB)", java.util.regex.Pattern.CASE_INSENSITIVE)
                            .matcher(value);
                    if (match.find()) {
                        return match.group(1) + " " + match.group(2).toUpperCase(Locale.ROOT);
                    }
                    return "Standard";
                })
                .findFirst()
                .orElse("accessory".equalsIgnoreCase(product.category()) ? "Standard" : "128 GB");
    }

    @Override
    @Transactional
    public Product update(UpdateProductCommand command) {
        Product existing = catalogPort.loadProductById(command.productId())
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        String slug = normalizeSlug(command.slug());
        if (catalogPort.existsSlugForOther(slug, existing.id())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug da ton tai");
        }
        String category = requireCategory(command.category());
        if (isDiscontinuedCategory(category) && !isDiscontinuedCategory(existing.category())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc TV da ngung kinh doanh — khong chuyen san pham sang TV");
        }
        ProductStatus status = existing.status();
        if (isDiscontinuedCategory(category)) {
            status = ProductStatus.HIDDEN;
        }
        Product updated = new Product(
                existing.id(),
                slug,
                required(command.name(), "Ten san pham khong duoc de trong"),
                category,
                existing.sellerId(),
                requirePrice(command.price()),
                ProductCatalogPolicy.normalizeOriginalPrice(command.originalPrice()),
                required(command.image(), "Anh san pham khong duoc de trong"),
                required(command.shortDescription(), "Mo ta ngan khong duoc de trong"),
                status,
                normalizeSpecs(command.specs())
        );
        Product saved = catalogPort.saveExisting(updated);
        return applyVariants(saved, command.variants(), false);
    }

    private Product applyVariants(Product product, List<ProductVariantDraft> variants, boolean creating) {
        if (product.id() == null) {
            return product;
        }
        if (variants != null && !variants.isEmpty()) {
            List<InventoryPort.VariantDraft> drafts = normalizeVariantDrafts(product, variants);
            inventoryPort.syncVariants(product.id(), drafts);
            long minPrice = drafts.stream().mapToLong(InventoryPort.VariantDraft::unitPrice).min().orElse(product.price());
            boolean anyVariantOriginal = drafts.stream().anyMatch(draft -> draft.originalPrice() != null);
            Long listingOriginal = anyVariantOriginal
                    ? listingOriginalForMinPrice(drafts, minPrice)
                    : product.originalPrice() != null && product.originalPrice() > minPrice
                            ? product.originalPrice()
                            : null;
            boolean priceChanged = minPrice > 0 && minPrice != product.price();
            boolean originalChanged = listingOriginal == null
                    ? product.originalPrice() != null
                    : !listingOriginal.equals(product.originalPrice());
            if (priceChanged || originalChanged) {
                Product repriced = new Product(
                        product.id(),
                        product.slug(),
                        product.name(),
                        product.category(),
                        product.sellerId(),
                        minPrice > 0 ? minPrice : product.price(),
                        listingOriginal,
                        product.image(),
                        product.shortDescription(),
                        product.status(),
                        product.specs()
                );
                return catalogPort.saveExisting(repriced);
            }
            return catalogPort.loadProductById(product.id()).orElse(product);
        }
        if (creating && !inventoryPort.hasVariants(product.id())) {
            String storage = defaultStorageFor(product);
            inventoryPort.saveVariant(product.id(), storage, "#1A1A1A", "Đen", 10, product.price());
        }
        return product;
    }

    private List<InventoryPort.VariantDraft> normalizeVariantDrafts(Product product, List<ProductVariantDraft> variants) {
        List<InventoryPort.VariantDraft> drafts = new java.util.ArrayList<>();
        for (ProductVariantDraft variant : variants) {
            if (variant == null) {
                continue;
            }
            String storage = variant.storage() == null ? "" : variant.storage().trim();
            String color = variant.color() == null ? "" : variant.color().trim();
            if (storage.isBlank() || color.isBlank()) {
                throw new CatalogException(HttpStatus.BAD_REQUEST, "Bien the can dung luong va mau sac");
            }
            long unitPrice = variant.unitPrice() == null || variant.unitPrice() < 1 ? product.price() : variant.unitPrice();
            Long originalPrice = ProductCatalogPolicy.normalizeOriginalPrice(variant.originalPrice());
            if (originalPrice != null && originalPrice < unitPrice) {
                throw new CatalogException(HttpStatus.BAD_REQUEST, "Gia goc bien the phai lon hon hoac bang gia ban");
            }
            if (originalPrice != null && originalPrice.equals(unitPrice)) {
                originalPrice = null;
            }
            drafts.add(new InventoryPort.VariantDraft(
                    storage,
                    color,
                    variant.colorName(),
                    variant.stock(),
                    unitPrice,
                    originalPrice,
                    normalizeVariantImage(variant.image())
            ));
        }
        if (drafts.isEmpty()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Can it nhat mot bien the de ban");
        }
        return drafts;
    }

    private static String normalizeVariantImage(String image) {
        if (image == null) {
            return null;
        }
        String next = image.trim();
        if (next.isEmpty()) {
            return null;
        }
        if (next.length() > 512) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Anh bien the khong hop le");
        }
        return next;
    }

    private static Long listingOriginalForMinPrice(List<InventoryPort.VariantDraft> drafts, long minPrice) {
        return drafts.stream()
                .filter(draft -> draft.unitPrice() == minPrice)
                .map(InventoryPort.VariantDraft::originalPrice)
                .filter(original -> original != null && original > minPrice)
                .findFirst()
                .orElse(null);
    }

    private static boolean isDiscontinuedCategory(String category) {
        return category != null && "tv".equalsIgnoreCase(category.trim());
    }

    @Override
    @Transactional
    public void hide(Long productId) {
        catalogPort.loadProductById(productId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        catalogPort.updateStatus(productId, ProductStatus.HIDDEN);
    }

    private Long requireShopSellerId() {
        String email = shopOwnerEmail == null ? "" : shopOwnerEmail.toLowerCase(Locale.ROOT);
        return catalogPort.findSellerIdByEmail(email)
                .orElseThrow(() -> new CatalogException(HttpStatus.INTERNAL_SERVER_ERROR, "Chua cau hinh shop ban hang"));
    }

    private Long requireSellerId(String email) {
        return requireMembership(email).sellerId();
    }

    private SellerMembership requireMembership(String email) {
        String normalized = required(email, "Phien dang nhap khong hop le").toLowerCase(Locale.ROOT);
        return authAccountPort.findSellerMembershipByEmail(normalized)
                .or(() -> catalogPort.findSellerIdByEmail(normalized)
                        .map(id -> new SellerMembership(id, "Shop", SellerStaffRole.OWNER, normalized, "")))
                .orElseThrow(() -> new CatalogException(HttpStatus.FORBIDDEN, "Tai khoan khong phai seller"));
    }

    private String requireCategory(String slug) {
        String normalized = required(slug, "Danh muc khong duoc de trong").toLowerCase(Locale.ROOT);
        catalogPort.loadCategoryBySlug(normalized)
                .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc khong hop le"));
        return normalized;
    }

    private String normalizeSlug(String slug) {
        String value = ProductCatalogPolicy.normalizeSlug(required(slug, "Slug khong duoc de trong"));
        if (value == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Slug khong hop le");
        }
        return value;
    }

    private long requirePrice(Long price) {
        if (!ProductCatalogPolicy.isValidPrice(price)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Gia san pham khong hop le");
        }
        return price;
    }

    private List<ProductSpec> normalizeSpecs(List<ProductSpec> specs) {
        if (specs == null || specs.isEmpty()) {
            return List.of();
        }
        return specs.stream()
                .filter(spec -> spec != null && notBlank(spec.label()) && notBlank(spec.value()))
                .map(spec -> new ProductSpec(spec.label().trim(), spec.value().trim()))
                .toList();
    }

    private String required(String value, String message) {
        if (!notBlank(value)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, message);
        }
        return value.trim();
    }

    private String blankToNull(String value) {
        if (!notBlank(value)) {
            return null;
        }
        return value.trim().toLowerCase(Locale.ROOT);
    }

    private boolean notBlank(String value) {
        return value != null && !value.isBlank();
    }
}
