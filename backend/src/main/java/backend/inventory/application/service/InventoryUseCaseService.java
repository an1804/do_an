package backend.inventory.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.out.CatalogPort;
import backend.inventory.application.port.in.ListAdminInventoryUseCase;
import backend.inventory.application.port.in.UpdateAdminVariantStockUseCase;
import backend.inventory.application.port.in.UpdateVariantStockUseCase;
import backend.inventory.application.port.in.query.ListSellerInventoryUseCase;
import backend.inventory.application.port.in.query.ListStockMovementsUseCase;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.application.port.out.StockChangeRequestPort;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockMovement;
import backend.inventory.domain.service.InventoryStockPolicy;
import backend.shared.exception.CatalogException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class InventoryUseCaseService implements
        ListSellerInventoryUseCase,
        UpdateVariantStockUseCase,
        ListStockMovementsUseCase,
        ListAdminInventoryUseCase,
        UpdateAdminVariantStockUseCase {

    private final InventoryPort inventoryPort;
    private final StockChangeRequestPort stockChangeRequestPort;
    private final CatalogPort catalogPort;
    private final AuthAccountPort authAccountPort;
    private final String shopOwnerEmail;

    public InventoryUseCaseService(
            InventoryPort inventoryPort,
            StockChangeRequestPort stockChangeRequestPort,
            CatalogPort catalogPort,
            AuthAccountPort authAccountPort,
            @Value("${app.seed.seller-email}") String shopOwnerEmail
    ) {
        this.inventoryPort = inventoryPort;
        this.stockChangeRequestPort = stockChangeRequestPort;
        this.catalogPort = catalogPort;
        this.authAccountPort = authAccountPort;
        this.shopOwnerEmail = shopOwnerEmail;
    }

    @Override
    public List<ProductVariant> list(String sellerEmail, String query, boolean lowStockOnly) {
        return inventoryPort.searchSellerVariants(requireMembership(sellerEmail).sellerId(), query, lowStockOnly);
    }

    @Override
    public List<ProductVariant> list(String query, boolean lowStockOnly) {
        return inventoryPort.searchSellerVariants(requireShopSellerId(), query, lowStockOnly);
    }

    @Override
    @Transactional
    public ProductVariant updateStock(Long variantId, int stock, String actorEmail) {
        if (!InventoryStockPolicy.isValidStock(stock)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So luong ton kho khong hop le");
        }
        Long sellerId = requireShopSellerId();
        ProductVariant existing = inventoryPort.findSellerVariant(sellerId, variantId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay bien the"));
        rejectRestockDiscontinued(existing, stock);
        String actor = actorEmail == null || actorEmail.isBlank() ? "admin" : actorEmail.trim().toLowerCase(Locale.ROOT);
        ProductVariant updated = inventoryPort.updateStock(variantId, stock, actor, "Admin cap nhat ton kho");
        stockChangeRequestPort.cancelPendingForVariant(
                sellerId,
                variantId,
                actor,
                "Admin cap nhat ton kho truc tiep"
        );
        return updated;
    }

    @Override
    @Transactional
    public ProductVariant updateStock(String sellerEmail, Long variantId, int stock) {
        throw new CatalogException(
                HttpStatus.FORBIDDEN,
                "Nhan vien phai gui yeu cau ton kho de Admin duyet"
        );
    }

    private static void rejectRestockDiscontinued(ProductVariant variant, int stock) {
        if (stock > 0 && variant.category() != null && "tv".equalsIgnoreCase(variant.category().trim())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc TV da ngung kinh doanh — khong nhap them ton kho");
        }
    }

    @Override
    public List<StockMovement> list(String sellerEmail, Long variantId, int limit) {
        SellerMembership membership = requireMembership(sellerEmail);
        inventoryPort.findSellerVariant(membership.sellerId(), variantId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay bien the"));
        return inventoryPort.listStockMovements(membership.sellerId(), variantId, limit);
    }

    private SellerMembership requireMembership(String email) {
        if (email == null || email.isBlank()) {
            throw new CatalogException(HttpStatus.FORBIDDEN, "Phien dang nhap khong hop le");
        }
        String normalized = email.toLowerCase(Locale.ROOT);
        return authAccountPort.findSellerMembershipByEmail(normalized)
                .or(() -> catalogPort.findSellerIdByEmail(normalized)
                        .map(id -> new SellerMembership(id, "Shop", SellerStaffRole.OWNER, normalized, "")))
                .orElseThrow(() -> new CatalogException(HttpStatus.FORBIDDEN, "Tai khoan khong phai seller"));
    }

    private Long requireShopSellerId() {
        String email = shopOwnerEmail == null ? "" : shopOwnerEmail.toLowerCase(Locale.ROOT);
        return catalogPort.findSellerIdByEmail(email)
                .orElseThrow(() -> new CatalogException(HttpStatus.INTERNAL_SERVER_ERROR, "Chua cau hinh shop ban hang"));
    }
}
