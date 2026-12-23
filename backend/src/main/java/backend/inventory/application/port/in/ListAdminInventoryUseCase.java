package backend.inventory.application.port.in;

import backend.inventory.domain.model.ProductVariant;

import java.util.List;

public interface ListAdminInventoryUseCase {
    List<ProductVariant> list(String query, boolean lowStockOnly);
}
