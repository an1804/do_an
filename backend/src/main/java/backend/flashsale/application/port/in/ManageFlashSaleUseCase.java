package backend.flashsale.application.port.in;

import backend.flashsale.application.port.in.command.UpsertFlashSaleSlotCommand;
import backend.flashsale.domain.model.FlashSaleSlot;

public interface ManageFlashSaleUseCase {
    FlashSaleSlot create(UpsertFlashSaleSlotCommand command);

    FlashSaleSlot update(Long id, UpsertFlashSaleSlotCommand command);

    void delete(Long id);
}
