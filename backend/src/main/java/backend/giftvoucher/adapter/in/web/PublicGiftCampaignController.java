package backend.giftvoucher.adapter.in.web;

import backend.giftvoucher.adapter.in.web.dto.GiftCampaignResponse;
import backend.giftvoucher.application.port.in.ListActiveGiftCampaignsUseCase;
import backend.giftvoucher.domain.service.GiftVoucherPolicy;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/gift-campaigns")
public class PublicGiftCampaignController {

    private final ListActiveGiftCampaignsUseCase listActiveGiftCampaignsUseCase;

    public PublicGiftCampaignController(ListActiveGiftCampaignsUseCase listActiveGiftCampaignsUseCase) {
        this.listActiveGiftCampaignsUseCase = listActiveGiftCampaignsUseCase;
    }

    @GetMapping("/active")
    public List<GiftCampaignResponse> listActive(
            @RequestParam(value = "triggerCategory", required = false) String triggerCategory,
            @RequestParam(value = "triggerBrand", required = false) String triggerBrand
    ) {
        String categoryFilter = triggerCategory == null ? "" : triggerCategory.trim().toLowerCase(Locale.ROOT);
        String brandFilter = triggerBrand == null ? "" : triggerBrand.trim().toLowerCase(Locale.ROOT);
        return listActiveGiftCampaignsUseCase.listActive().stream()
                .filter(campaign -> categoryFilter.isBlank()
                        || categoryFilter.equalsIgnoreCase(campaign.triggerCategorySlug()))
                .filter(campaign -> brandFilter.isBlank()
                        || GiftVoucherPolicy.matchesTriggerBrand(campaign, brandFilter))
                .map(GiftVoucherWebMapper::toCampaignResponse)
                .toList();
    }
}
