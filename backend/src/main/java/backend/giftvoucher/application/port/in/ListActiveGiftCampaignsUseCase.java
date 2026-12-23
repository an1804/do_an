package backend.giftvoucher.application.port.in;

import backend.giftvoucher.domain.model.GiftVoucherCampaign;

import java.util.List;

public interface ListActiveGiftCampaignsUseCase {
    List<GiftVoucherCampaign> listActive();
}
