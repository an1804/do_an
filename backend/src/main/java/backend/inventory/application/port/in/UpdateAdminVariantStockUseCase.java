package backend.inventory.application.port.in;

import backend.inventory.domain.model.ProductVariant;

public interface UpdateAdminVariantStockUseCase {
    ProductVariant updateStock(Long variantId, int stock, String actorEmail);
}
