package backend.flashsale.application.port.in;

import backend.flashsale.domain.model.FlashSaleSlot;

import java.util.List;

public interface ListFlashSaleSlotsUseCase {
    List<FlashSaleSlot> listAll();

    List<FlashSaleSlot> listTimeline(int limit);
}
