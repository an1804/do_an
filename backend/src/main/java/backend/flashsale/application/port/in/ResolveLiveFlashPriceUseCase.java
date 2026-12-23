package backend.flashsale.application.port.in;

import java.util.Optional;

public interface ResolveLiveFlashPriceUseCase {
    Optional<Long> priceForProduct(Long productId);

    /**
     * Consumes live flash quota for a product. Returns the flash item id when reserved.
     */
    Optional<Long> consumeLive(Long productId, int quantity);

    void release(Long flashSaleItemId, int quantity);
}
