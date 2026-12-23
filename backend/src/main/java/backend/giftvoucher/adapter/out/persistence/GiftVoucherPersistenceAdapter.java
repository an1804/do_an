package backend.giftvoucher.adapter.out.persistence;

import backend.giftvoucher.adapter.out.persistence.entity.CustomerGiftVoucherEntity;
import backend.giftvoucher.adapter.out.persistence.entity.GiftVoucherCampaignEntity;
import backend.giftvoucher.adapter.out.persistence.repository.CustomerGiftVoucherJpaRepository;
import backend.giftvoucher.adapter.out.persistence.repository.GiftVoucherCampaignJpaRepository;
import backend.giftvoucher.application.port.out.GiftVoucherPort;
import backend.giftvoucher.domain.model.CustomerGiftVoucher;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Component
public class GiftVoucherPersistenceAdapter implements GiftVoucherPort {

    private final GiftVoucherCampaignJpaRepository campaignJpaRepository;
    private final CustomerGiftVoucherJpaRepository issuedJpaRepository;

    public GiftVoucherPersistenceAdapter(
            GiftVoucherCampaignJpaRepository campaignJpaRepository,
            CustomerGiftVoucherJpaRepository issuedJpaRepository
    ) {
        this.campaignJpaRepository = campaignJpaRepository;
        this.issuedJpaRepository = issuedJpaRepository;
    }

    @Override
    public List<GiftVoucherCampaign> findAllCampaigns() {
        return campaignJpaRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(GiftVoucherPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public List<GiftVoucherCampaign> findActiveCampaigns() {
        return campaignJpaRepository.findByActiveTrueOrderByCreatedAtDesc().stream()
                .map(GiftVoucherPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<GiftVoucherCampaign> findCampaignById(Long id) {
        return campaignJpaRepository.findById(id).map(GiftVoucherPersistenceMapper::toDomain);
    }

    @Override
    public GiftVoucherCampaign saveCampaign(GiftVoucherCampaign campaign) {
        GiftVoucherCampaignEntity entity = campaign.id() == null
                ? new GiftVoucherCampaignEntity()
                : campaignJpaRepository.findById(campaign.id()).orElseGet(GiftVoucherCampaignEntity::new);
        GiftVoucherPersistenceMapper.apply(entity, campaign);
        return GiftVoucherPersistenceMapper.toDomain(campaignJpaRepository.save(entity));
    }

    @Override
    public void deleteCampaign(Long id) {
        campaignJpaRepository.deleteById(id);
    }

    @Override
    public boolean existsIssued(Long campaignId, String sourceOrderCode) {
        return issuedJpaRepository.existsByCampaignIdAndSourceOrderCode(campaignId, sourceOrderCode);
    }

    @Override
    public CustomerGiftVoucher saveIssued(CustomerGiftVoucher voucher) {
        CustomerGiftVoucherEntity entity = voucher.id() == null
                ? new CustomerGiftVoucherEntity()
                : issuedJpaRepository.findById(voucher.id()).orElseGet(CustomerGiftVoucherEntity::new);
        GiftVoucherPersistenceMapper.apply(entity, voucher);
        return GiftVoucherPersistenceMapper.toDomain(issuedJpaRepository.save(entity));
    }

    @Override
    public Optional<CustomerGiftVoucher> findByCode(String code) {
        return issuedJpaRepository.findByCodeIgnoreCase(code).map(GiftVoucherPersistenceMapper::toDomain);
    }

    @Override
    public List<CustomerGiftVoucher> findUsableByPhone(String phone) {
        return issuedJpaRepository.findUsableByPhone(phone, Instant.now()).stream()
                .map(GiftVoucherPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public List<CustomerGiftVoucher> findAllByPhone(String phone) {
        return issuedJpaRepository.findByCustomerPhoneOrderByIssuedAtDesc(phone).stream()
                .map(GiftVoucherPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public boolean tryMarkUsed(String code, String usedOrderCode) {
        return issuedJpaRepository.tryMarkUsed(code, usedOrderCode) > 0;
    }

    @Override
    @org.springframework.transaction.annotation.Transactional
    public boolean releaseUsed(String code, String usedOrderCode) {
        if (code == null || code.isBlank() || usedOrderCode == null || usedOrderCode.isBlank()) {
            return false;
        }
        return issuedJpaRepository.releaseUsed(code.trim(), usedOrderCode.trim()) > 0;
    }
}
