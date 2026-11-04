package backend.inventory.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.SellerMembership;
import backend.auth.domain.model.SellerStaffRole;
import backend.catalog.application.port.out.CatalogPort;
import backend.inventory.application.port.in.ListSellerInventoryUseCase;
import backend.inventory.application.port.in.UpdateVariantStockUseCase;
import backend.inventory.application.port.out.InventoryPort;
import backend.inventory.domain.model.ProductVariant;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
@Transactional(readOnly = true)
public class InventoryUseCaseService implements ListSellerInventoryUseCase, UpdateVariantStockUseCase {

    private final InventoryPort inventoryPort;
    private final CatalogPort catalogPort;
    private final AuthAccountPort authAccountPort;

    public InventoryUseCaseService(
            InventoryPort inventoryPort,
            CatalogPort catalogPort,
            AuthAccountPort authAccountPort
    ) {
        this.inventoryPort = inventoryPort;
        this.catalogPort = catalogPort;
        this.authAccountPort = authAccountPort;
    }

    @Override
    public List<ProductVariant> list(String sellerEmail, String query, boolean lowStockOnly) {
        return inventoryPort.searchSellerVariants(requireMembership(sellerEmail).sellerId(), query, lowStockOnly);
    }

    @Override
    @Transactional
    public ProductVariant updateStock(String sellerEmail, Long variantId, int stock) {
        if (stock < 0) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So luong ton kho khong hop le");
        }
        Long sellerId = requireMembership(sellerEmail).sellerId();
        inventoryPort.findSellerVariant(sellerId, variantId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay bien the"));
        return inventoryPort.updateStock(variantId, stock);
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
}
