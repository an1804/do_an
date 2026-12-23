package backend.inventory.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.out.CatalogPort;
import backend.inventory.application.port.in.ApproveAdminStockRequestUseCase;
import backend.inventory.application.port.in.CancelSellerStockRequestUseCase;
import backend.inventory.application.port.in.CreateSellerStockRequestUseCase;
import backend.inventory.application.port.in.RejectAdminStockRequestUseCase;
import backend.inventory.application.port.in.query.ListAdminStockRequestsUseCase;
import backend.inventory.application.port.in.query.ListSellerStockRequestsUseCase;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.application.port.out.StockChangeRequestPort;
import backend.inventory.domain.model.ProductVariant;
import backend.inventory.domain.model.StockChangeRequest;
import backend.inventory.domain.model.StockChangeRequestStatus;
import backend.inventory.domain.service.InventoryStockPolicy;
import backend.inventory.domain.service.StockChangeApprovalPolicy;
import backend.shared.exception.CatalogException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class StockChangeRequestUseCaseService implements
        CreateSellerStockRequestUseCase,
        ListSellerStockRequestsUseCase,
        CancelSellerStockRequestUseCase,
        ListAdminStockRequestsUseCase,
        ApproveAdminStockRequestUseCase,
        RejectAdminStockRequestUseCase {

    private final InventoryPort inventoryPort;
    private final StockChangeRequestPort stockChangeRequestPort;
    private final CatalogPort catalogPort;
    private final AuthAccountPort authAccountPort;
    private final String shopOwnerEmail;

    public StockChangeRequestUseCaseService(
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
    @Transactional
    public StockChangeRequest create(String sellerEmail, Long variantId, int requestedStock) {
        if (!InventoryStockPolicy.isValidStock(requestedStock)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So luong ton kho khong hop le");
        }
        SellerMembership membership = requireMembership(sellerEmail);
        ProductVariant existing = inventoryPort.findSellerVariant(membership.sellerId(), variantId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay bien the"));
        rejectRestockDiscontinued(existing, requestedStock);
        if (requestedStock == existing.stock()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So luong ton kho khong doi");
        }
        if (stockChangeRequestPort.findPendingByVariant(membership.sellerId(), variantId).isPresent()) {
            throw new CatalogException(HttpStatus.CONFLICT, "Bien the dang co yeu cau ton kho cho duyet");
        }
        return stockChangeRequestPort.createPending(
                membership.sellerId(),
                variantId,
                membership.email(),
                existing.stock(),
                requestedStock,
                StockChangeApprovalPolicy.quantityDelta(existing.stock(), requestedStock)
        );
    }

    @Override
    public List<StockChangeRequest> list(String sellerEmail, StockChangeRequestStatus status, int limit) {
        return stockChangeRequestPort.listBySeller(requireMembership(sellerEmail).sellerId(), status, limit);
    }

    @Override
    @Transactional
    public StockChangeRequest cancel(String sellerEmail, Long requestId) {
        SellerMembership membership = requireMembership(sellerEmail);
        StockChangeRequest existing = requirePending(membership.sellerId(), requestId);
        return stockChangeRequestPort.markReviewed(
                existing.id(),
                StockChangeRequestStatus.CANCELLED,
                membership.email(),
                "Seller huy yeu cau"
        );
    }

    @Override
    public List<StockChangeRequest> list(StockChangeRequestStatus status, int limit) {
        return stockChangeRequestPort.listBySeller(requireShopSellerId(), status, limit);
    }

    @Override
    @Transactional
    public StockChangeRequest approve(String adminEmail, Long requestId, String note) {
        Long sellerId = requireShopSellerId();
        StockChangeRequest existing = requirePending(sellerId, requestId);
        ProductVariant variant = inventoryPort.findSellerVariant(sellerId, existing.variantId())
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay bien the"));
        int nextStock = StockChangeApprovalPolicy.appliedStock(
                variant.stock(),
                existing.stockBefore(),
                existing.requestedStock()
        );
        if (!InventoryStockPolicy.isValidStock(nextStock)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ton kho sau duyet khong hop le");
        }
        rejectRestockDiscontinued(variant, nextStock);
        String actor = normalizeActor(adminEmail, "admin");
        inventoryPort.updateStock(
                variant.id(),
                nextStock,
                actor,
                "Admin duyet yeu cau ton kho #" + existing.id()
        );
        return stockChangeRequestPort.markReviewed(
                existing.id(),
                StockChangeRequestStatus.APPROVED,
                actor,
                note
        );
    }

    @Override
    @Transactional
    public StockChangeRequest reject(String adminEmail, Long requestId, String note) {
        Long sellerId = requireShopSellerId();
        StockChangeRequest existing = requirePending(sellerId, requestId);
        return stockChangeRequestPort.markReviewed(
                existing.id(),
                StockChangeRequestStatus.REJECTED,
                normalizeActor(adminEmail, "admin"),
                note == null || note.isBlank() ? "Admin tu choi yeu cau" : note
        );
    }

    private StockChangeRequest requirePending(Long sellerId, Long requestId) {
        StockChangeRequest existing = stockChangeRequestPort.findById(sellerId, requestId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay yeu cau ton kho"));
        if (!existing.status().isPending()) {
            throw new CatalogException(HttpStatus.CONFLICT, "Yeu cau ton kho khong con cho duyet");
        }
        return existing;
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

    private static void rejectRestockDiscontinued(ProductVariant variant, int stock) {
        if (stock > 0 && variant.category() != null && "tv".equalsIgnoreCase(variant.category().trim())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc TV da ngung kinh doanh — khong nhap them ton kho");
        }
    }

    private static String normalizeActor(String email, String fallback) {
        if (email == null || email.isBlank()) {
            return fallback;
        }
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
