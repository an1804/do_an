package backend.giftvoucher.adapter.in.web;

import backend.giftvoucher.adapter.in.web.dto.GiftCampaignResponse;
import backend.giftvoucher.adapter.in.web.dto.UpsertGiftCampaignRequest;
import backend.giftvoucher.application.port.in.CreateGiftCampaignUseCase;
import backend.giftvoucher.application.port.in.DeleteGiftCampaignUseCase;
import backend.giftvoucher.application.port.in.ListGiftCampaignsUseCase;
import backend.giftvoucher.application.port.in.UpdateGiftCampaignUseCase;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/gift-campaigns")
public class AdminGiftCampaignController {

    private final ListGiftCampaignsUseCase listGiftCampaignsUseCase;
    private final CreateGiftCampaignUseCase createGiftCampaignUseCase;
    private final UpdateGiftCampaignUseCase updateGiftCampaignUseCase;
    private final DeleteGiftCampaignUseCase deleteGiftCampaignUseCase;

    public AdminGiftCampaignController(
            ListGiftCampaignsUseCase listGiftCampaignsUseCase,
            CreateGiftCampaignUseCase createGiftCampaignUseCase,
            UpdateGiftCampaignUseCase updateGiftCampaignUseCase,
            DeleteGiftCampaignUseCase deleteGiftCampaignUseCase
    ) {
        this.listGiftCampaignsUseCase = listGiftCampaignsUseCase;
        this.createGiftCampaignUseCase = createGiftCampaignUseCase;
        this.updateGiftCampaignUseCase = updateGiftCampaignUseCase;
        this.deleteGiftCampaignUseCase = deleteGiftCampaignUseCase;
    }

    @GetMapping
    public List<GiftCampaignResponse> list() {
        return listGiftCampaignsUseCase.listAll().stream()
                .map(GiftVoucherWebMapper::toCampaignResponse)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public GiftCampaignResponse create(@RequestBody @Valid UpsertGiftCampaignRequest request) {
        return GiftVoucherWebMapper.toCampaignResponse(
                createGiftCampaignUseCase.create(GiftVoucherWebMapper.toCommand(request))
        );
    }

    @PutMapping("/{id}")
    public GiftCampaignResponse update(
            @PathVariable Long id,
            @RequestBody @Valid UpsertGiftCampaignRequest request
    ) {
        return GiftVoucherWebMapper.toCampaignResponse(
                updateGiftCampaignUseCase.update(id, GiftVoucherWebMapper.toCommand(request))
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        deleteGiftCampaignUseCase.delete(id);
    }
}
