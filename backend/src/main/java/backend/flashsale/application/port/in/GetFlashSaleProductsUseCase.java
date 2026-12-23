package backend.flashsale.application.port.in;

import backend.catalog.domain.model.Product;

import java.util.List;

public interface GetFlashSaleProductsUseCase {
    /**
     * Products for a slot with {@code price} overridden to flash price and
     * {@code originalPrice} set to catalog price when higher.
     */
    List<Product> productsForSlot(Long slotId);
}
