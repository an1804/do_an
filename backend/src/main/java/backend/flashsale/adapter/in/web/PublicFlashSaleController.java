package backend.flashsale.adapter.in.web;

import backend.catalog.adapter.in.web.CatalogWebMapper;
import backend.catalog.adapter.in.web.dto.ProductResponse;
import backend.flashsale.adapter.in.web.dto.FlashSaleSlotResponse;
import backend.flashsale.application.port.in.GetFlashSaleProductsUseCase;
import backend.flashsale.application.port.in.ListFlashSaleSlotsUseCase;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/flash-sales")
public class PublicFlashSaleController {

    private final ListFlashSaleSlotsUseCase listFlashSaleSlotsUseCase;
    private final GetFlashSaleProductsUseCase getFlashSaleProductsUseCase;

    public PublicFlashSaleController(
            ListFlashSaleSlotsUseCase listFlashSaleSlotsUseCase,
            GetFlashSaleProductsUseCase getFlashSaleProductsUseCase
    ) {
        this.listFlashSaleSlotsUseCase = listFlashSaleSlotsUseCase;
        this.getFlashSaleProductsUseCase = getFlashSaleProductsUseCase;
    }

    @GetMapping("/slots")
    public List<FlashSaleSlotResponse> slots(@RequestParam(required = false, defaultValue = "5") int limit) {
        return listFlashSaleSlotsUseCase.listTimeline(Math.min(Math.max(limit, 1), 12)).stream()
                .map(FlashSaleWebMapper::toResponse)
                .toList();
    }

    @GetMapping("/slots/{id}/products")
    public List<ProductResponse> products(@PathVariable Long id) {
        return getFlashSaleProductsUseCase.productsForSlot(id).stream()
                .map(CatalogWebMapper::toResponse)
                .toList();
    }
}
