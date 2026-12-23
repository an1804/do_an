package backend.flashsale.adapter.in.web;

import backend.flashsale.adapter.in.web.dto.FlashSaleSlotResponse;
import backend.flashsale.adapter.in.web.dto.UpsertFlashSaleRequest;
import backend.flashsale.application.port.in.ListFlashSaleSlotsUseCase;
import backend.flashsale.application.port.in.ManageFlashSaleUseCase;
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
@RequestMapping("/api/admin/flash-sales")
public class AdminFlashSaleController {

    private final ListFlashSaleSlotsUseCase listFlashSaleSlotsUseCase;
    private final ManageFlashSaleUseCase manageFlashSaleUseCase;

    public AdminFlashSaleController(
            ListFlashSaleSlotsUseCase listFlashSaleSlotsUseCase,
            ManageFlashSaleUseCase manageFlashSaleUseCase
    ) {
        this.listFlashSaleSlotsUseCase = listFlashSaleSlotsUseCase;
        this.manageFlashSaleUseCase = manageFlashSaleUseCase;
    }

    @GetMapping
    public List<FlashSaleSlotResponse> list() {
        return listFlashSaleSlotsUseCase.listAll().stream()
                .map(FlashSaleWebMapper::toResponse)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FlashSaleSlotResponse create(@RequestBody @Valid UpsertFlashSaleRequest request) {
        return FlashSaleWebMapper.toResponse(manageFlashSaleUseCase.create(FlashSaleWebMapper.toCommand(request)));
    }

    @PutMapping("/{id}")
    public FlashSaleSlotResponse update(
            @PathVariable Long id,
            @RequestBody @Valid UpsertFlashSaleRequest request
    ) {
        return FlashSaleWebMapper.toResponse(manageFlashSaleUseCase.update(id, FlashSaleWebMapper.toCommand(request)));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        manageFlashSaleUseCase.delete(id);
    }
}
