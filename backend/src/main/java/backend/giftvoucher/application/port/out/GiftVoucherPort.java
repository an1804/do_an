package backend.giftvoucher.application.port.out;

import backend.giftvoucher.domain.model.CustomerGiftVoucher;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;

import java.util.List;
import java.util.Optional;

public interface GiftVoucherPort {
    List<GiftVoucherCampaign> findAllCampaigns();

    List<GiftVoucherCampaign> findActiveCampaigns();

    Optional<GiftVoucherCampaign> findCampaignById(Long id);

    GiftVoucherCampaign saveCampaign(GiftVoucherCampaign campaign);

    void deleteCampaign(Long id);

    boolean existsIssued(Long campaignId, String sourceOrderCode);

    CustomerGiftVoucher saveIssued(CustomerGiftVoucher voucher);

    Optional<CustomerGiftVoucher> findByCode(String code);

    List<CustomerGiftVoucher> findUsableByPhone(String phone);

    List<CustomerGiftVoucher> findAllByPhone(String phone);

    boolean tryMarkUsed(String code, String usedOrderCode);

    /** Re-opens a gift voucher previously consumed by this order. */
    boolean releaseUsed(String code, String usedOrderCode);
}
