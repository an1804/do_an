package backend.flashsale.application.port.out;

import backend.flashsale.domain.model.FlashSaleItem;
import backend.flashsale.domain.model.FlashSaleSlot;

import java.util.List;
import java.util.Optional;

public interface FlashSalePort {

    List<FlashSaleSlot> findAll();

    Optional<FlashSaleSlot> findById(Long id);

    FlashSaleSlot save(FlashSaleSlot slot);

    void deleteById(Long id);

    void replaceItems(Long slotId, List<FlashSaleItem> items);

    Optional<Long> findLiveFlashPrice(Long productId);

    Optional<FlashSaleItem> findLiveAvailableItem(Long productId);

    boolean tryConsume(Long itemId, int quantity);

    void release(Long itemId, int quantity);
}
