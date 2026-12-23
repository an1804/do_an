package backend.inventory.application.port.in.query;

import backend.inventory.domain.model.ProductVariant;

import java.util.List;

public interface ListSellerInventoryUseCase {
    List<ProductVariant> list(String sellerEmail, String query, boolean lowStockOnly);
}
