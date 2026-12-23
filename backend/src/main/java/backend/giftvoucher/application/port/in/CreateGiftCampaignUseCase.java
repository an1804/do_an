package backend.giftvoucher.application.port.in;

import backend.giftvoucher.application.port.in.command.UpsertGiftCampaignCommand;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;

public interface CreateGiftCampaignUseCase {
    GiftVoucherCampaign create(UpsertGiftCampaignCommand command);
}
