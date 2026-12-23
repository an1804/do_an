package backend.flashsale.application.service;

import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.flashsale.application.port.in.GetFlashSaleProductsUseCase;
import backend.flashsale.application.port.in.ListFlashSaleSlotsUseCase;
import backend.flashsale.application.port.in.ManageFlashSaleUseCase;
import backend.flashsale.application.port.in.ResolveLiveFlashPriceUseCase;
import backend.flashsale.application.port.in.command.UpsertFlashSaleSlotCommand;
import backend.flashsale.application.port.out.FlashSalePort;
import backend.flashsale.domain.model.FlashSaleItem;
import backend.flashsale.domain.model.FlashSaleSlot;
import backend.flashsale.domain.service.FlashSaleSchedulePolicy;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class FlashSaleUseCaseService implements
        ListFlashSaleSlotsUseCase,
        ManageFlashSaleUseCase,
        GetFlashSaleProductsUseCase,
        ResolveLiveFlashPriceUseCase {

    private final FlashSalePort flashSalePort;
    private final CatalogPort catalogPort;

    public FlashSaleUseCaseService(FlashSalePort flashSalePort, CatalogPort catalogPort) {
        this.flashSalePort = flashSalePort;
        this.catalogPort = catalogPort;
    }

    @Override
    public List<FlashSaleSlot> listAll() {
        return flashSalePort.findAll();
    }

    @Override
    public List<FlashSaleSlot> listTimeline(int limit) {
        return FlashSaleSchedulePolicy.timeline(flashSalePort.findAll(), Instant.now(), limit);
    }

    @Override
    @Transactional
    public FlashSaleSlot create(UpsertFlashSaleSlotCommand command) {
        FlashSaleSlot draft = toSlot(null, command, Instant.now());
        FlashSaleSlot saved = flashSalePort.save(draft);
        if (command.items() != null && !command.items().isEmpty()) {
            flashSalePort.replaceItems(saved.id(), toItems(saved.id(), command.items()));
            return flashSalePort.findById(saved.id()).orElse(saved);
        }
        return saved;
    }

    @Override
    @Transactional
    public FlashSaleSlot update(Long id, UpsertFlashSaleSlotCommand command) {
        FlashSaleSlot existing = flashSalePort.findById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay khung flash sale"));
        FlashSaleSlot draft = toSlot(existing.id(), command, existing.createdAt());
        flashSalePort.save(draft);
        if (command.items() != null) {
            flashSalePort.replaceItems(id, toItems(id, command.items()));
        }
        return flashSalePort.findById(id).orElseThrow();
    }

    @Override
    @Transactional
    public void delete(Long id) {
        flashSalePort.findById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay khung flash sale"));
        flashSalePort.deleteById(id);
    }

    @Override
    public List<Product> productsForSlot(Long slotId) {
        FlashSaleSlot slot = flashSalePort.findById(slotId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay khung flash sale"));
        List<Product> result = new ArrayList<>();
        for (FlashSaleItem item : slot.items()) {
            if (!item.available()) {
                continue;
            }
            catalogPort.loadPublicProductById(item.productId()).ifPresent(product -> {
                long original = product.originalPrice() != null && product.originalPrice() > product.price()
                        ? product.originalPrice()
                        : product.price();
                if (original <= item.flashPrice()) {
                    original = Math.max(item.flashPrice() + 1, product.price());
                }
                result.add(new Product(
                        product.id(),
                        product.slug(),
                        product.name(),
                        product.category(),
                        product.sellerId(),
                        item.flashPrice(),
                        original,
                        product.image(),
                        product.shortDescription(),
                        product.status(),
                        product.specs()
                ));
            });
        }
        return result;
    }

    @Override
    public Optional<Long> priceForProduct(Long productId) {
        return flashSalePort.findLiveFlashPrice(productId);
    }

    @Override
    @Transactional
    public Optional<Long> consumeLive(Long productId, int quantity) {
        if (productId == null || quantity < 1) {
            return Optional.empty();
        }
        Optional<FlashSaleItem> live = flashSalePort.findLiveAvailableItem(productId);
        if (live.isEmpty() || live.get().id() == null) {
            return Optional.empty();
        }
        if (!flashSalePort.tryConsume(live.get().id(), quantity)) {
            return Optional.empty();
        }
        return Optional.of(live.get().id());
    }

    @Override
    @Transactional
    public void release(Long flashSaleItemId, int quantity) {
        flashSalePort.release(flashSaleItemId, quantity);
    }

    private FlashSaleSlot toSlot(Long id, UpsertFlashSaleSlotCommand command, Instant createdAt) {
        if (command.title() == null || command.title().isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Tieu de khung flash sale bat buoc");
        }
        if (command.startsAt() == null || command.endsAt() == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Thoi gian bat dau/ket thuc bat buoc");
        }
        if (!command.endsAt().isAfter(command.startsAt())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Thoi gian ket thuc phai sau bat dau");
        }
        return new FlashSaleSlot(
                id,
                command.title().trim(),
                command.startsAt(),
                command.endsAt(),
                command.active(),
                createdAt == null ? Instant.now() : createdAt,
                List.of()
        );
    }

    private List<FlashSaleItem> toItems(Long slotId, List<UpsertFlashSaleSlotCommand.FlashSaleItemInput> inputs) {
        List<FlashSaleItem> items = new ArrayList<>();
        int index = 0;
        for (UpsertFlashSaleSlotCommand.FlashSaleItemInput input : inputs) {
            if (input == null || input.productId() == null) {
                continue;
            }
            if (input.flashPrice() < 1) {
                throw new CatalogException(HttpStatus.BAD_REQUEST, "Gia flash khong hop le");
            }
            int quantity = input.quantity() < 1 ? 10 : input.quantity();
            catalogPort.loadProductById(input.productId())
                    .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "San pham khong ton tai: " + input.productId()));
            items.add(new FlashSaleItem(
                    null,
                    slotId,
                    input.productId(),
                    input.flashPrice(),
                    input.sortOrder() > 0 ? input.sortOrder() : index,
                    quantity,
                    0
            ));
            index++;
        }
        return items;
    }
}
