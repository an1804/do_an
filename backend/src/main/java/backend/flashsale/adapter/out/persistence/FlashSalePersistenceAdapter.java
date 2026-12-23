package backend.flashsale.adapter.out.persistence;

import backend.flashsale.adapter.out.persistence.entity.FlashSaleItemEntity;
import backend.flashsale.adapter.out.persistence.entity.FlashSaleSlotEntity;
import backend.flashsale.adapter.out.persistence.repository.FlashSaleItemJpaRepository;
import backend.flashsale.adapter.out.persistence.repository.FlashSaleSlotJpaRepository;
import backend.flashsale.application.port.out.FlashSalePort;
import backend.flashsale.domain.model.FlashSaleItem;
import backend.flashsale.domain.model.FlashSaleSlot;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Component
public class FlashSalePersistenceAdapter implements FlashSalePort {

    private final FlashSaleSlotJpaRepository slotJpaRepository;
    private final FlashSaleItemJpaRepository itemJpaRepository;

    public FlashSalePersistenceAdapter(
            FlashSaleSlotJpaRepository slotJpaRepository,
            FlashSaleItemJpaRepository itemJpaRepository
    ) {
        this.slotJpaRepository = slotJpaRepository;
        this.itemJpaRepository = itemJpaRepository;
    }

    @Override
    public List<FlashSaleSlot> findAll() {
        return slotJpaRepository.findAllFetchItems().stream().map(this::toDomain).toList();
    }

    @Override
    public Optional<FlashSaleSlot> findById(Long id) {
        if (id == null) {
            return Optional.empty();
        }
        return slotJpaRepository.findByIdFetchItems(id).map(this::toDomain);
    }

    @Override
    @Transactional
    public FlashSaleSlot save(FlashSaleSlot slot) {
        FlashSaleSlotEntity entity = slot.id() == null
                ? new FlashSaleSlotEntity()
                : slotJpaRepository.findByIdFetchItems(slot.id()).orElseGet(FlashSaleSlotEntity::new);
        entity.setTitle(slot.title());
        entity.setStartsAt(slot.startsAt());
        entity.setEndsAt(slot.endsAt());
        entity.setActive(slot.active());
        if (entity.getCreatedAt() == null) {
            entity.setCreatedAt(slot.createdAt() == null ? Instant.now() : slot.createdAt());
        }
        if (slot.id() == null && slot.items() != null && !slot.items().isEmpty()) {
            entity.getItems().clear();
            for (FlashSaleItem item : slot.items()) {
                entity.getItems().add(toItemEntity(entity, item, 0));
            }
        }
        return toDomain(slotJpaRepository.save(entity));
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        slotJpaRepository.deleteById(id);
    }

    @Override
    @Transactional
    public void replaceItems(Long slotId, List<FlashSaleItem> items) {
        FlashSaleSlotEntity entity = slotJpaRepository.findByIdFetchItems(slotId)
                .orElseThrow();
        Map<Long, Integer> soldByProduct = new HashMap<>();
        if (entity.getItems() != null) {
            for (FlashSaleItemEntity existing : entity.getItems()) {
                soldByProduct.put(existing.getProductId(), existing.getSoldQuantity());
            }
        }
        entity.getItems().clear();
        slotJpaRepository.flush();
        if (items != null) {
            for (FlashSaleItem item : items) {
                int sold = soldByProduct.getOrDefault(item.productId(), 0);
                entity.getItems().add(toItemEntity(entity, item, sold));
            }
        }
        slotJpaRepository.save(entity);
    }

    @Override
    public Optional<Long> findLiveFlashPrice(Long productId) {
        if (productId == null) {
            return Optional.empty();
        }
        List<Long> prices = slotJpaRepository.findLiveFlashPrices(productId, Instant.now());
        return prices.stream().findFirst();
    }

    @Override
    public Optional<FlashSaleItem> findLiveAvailableItem(Long productId) {
        if (productId == null) {
            return Optional.empty();
        }
        return itemJpaRepository.findLiveAvailable(productId, Instant.now()).stream()
                .findFirst()
                .map(this::toItemDomain);
    }

    @Override
    @Transactional
    public boolean tryConsume(Long itemId, int quantity) {
        if (itemId == null || quantity < 1) {
            return false;
        }
        return itemJpaRepository.tryConsume(itemId, quantity) > 0;
    }

    @Override
    @Transactional
    public void release(Long itemId, int quantity) {
        if (itemId == null || quantity < 1) {
            return;
        }
        itemJpaRepository.release(itemId, quantity);
    }

    private FlashSaleItemEntity toItemEntity(FlashSaleSlotEntity slot, FlashSaleItem item, int soldQuantity) {
        FlashSaleItemEntity entity = new FlashSaleItemEntity();
        entity.setSlot(slot);
        entity.setProductId(item.productId());
        entity.setFlashPrice(item.flashPrice());
        entity.setSortOrder(item.sortOrder());
        int quantity = item.quantity() < 1 ? 10 : item.quantity();
        entity.setQuantity(Math.max(quantity, soldQuantity));
        entity.setSoldQuantity(Math.max(0, soldQuantity));
        return entity;
    }

    private FlashSaleSlot toDomain(FlashSaleSlotEntity entity) {
        List<FlashSaleItem> items = new ArrayList<>();
        if (entity.getItems() != null) {
            for (FlashSaleItemEntity item : entity.getItems()) {
                items.add(toItemDomain(item));
            }
        }
        return new FlashSaleSlot(
                entity.getId(),
                entity.getTitle(),
                entity.getStartsAt(),
                entity.getEndsAt(),
                entity.isActive(),
                entity.getCreatedAt(),
                items
        );
    }

    private FlashSaleItem toItemDomain(FlashSaleItemEntity item) {
        Long slotId = item.getSlot() == null ? null : item.getSlot().getId();
        return new FlashSaleItem(
                item.getId(),
                slotId,
                item.getProductId(),
                item.getFlashPrice(),
                item.getSortOrder(),
                item.getQuantity(),
                item.getSoldQuantity()
        );
    }
}
