package backend.inventory.application.port.in;

import backend.inventory.domain.model.ProductVariant;

public interface UpdateVariantStockUseCase {
    ProductVariant updateStock(String sellerEmail, Long variantId, int stock);
}
