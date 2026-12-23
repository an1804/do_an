package backend.giftvoucher.application.port.in;

import backend.giftvoucher.domain.model.GiftVoucherCampaign;

import java.util.List;

public interface ListGiftCampaignsUseCase {
    List<GiftVoucherCampaign> listAll();
}
