package backend.giftvoucher.adapter.out.persistence.repository;

import backend.giftvoucher.adapter.out.persistence.entity.GiftVoucherCampaignEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GiftVoucherCampaignJpaRepository extends JpaRepository<GiftVoucherCampaignEntity, Long> {
    List<GiftVoucherCampaignEntity> findAllByOrderByCreatedAtDesc();

    List<GiftVoucherCampaignEntity> findByActiveTrueOrderByCreatedAtDesc();

    boolean existsByNameIgnoreCase(String name);
}
