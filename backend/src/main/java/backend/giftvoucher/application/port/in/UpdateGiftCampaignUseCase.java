package backend.giftvoucher.application.port.in;

import backend.giftvoucher.application.port.in.command.UpsertGiftCampaignCommand;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;

public interface UpdateGiftCampaignUseCase {
    GiftVoucherCampaign update(Long id, UpsertGiftCampaignCommand command);
}
