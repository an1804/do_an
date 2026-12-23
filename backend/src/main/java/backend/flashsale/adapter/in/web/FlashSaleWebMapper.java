package backend.flashsale.adapter.in.web;

import backend.flashsale.adapter.in.web.dto.FlashSaleItemResponse;
import backend.flashsale.adapter.in.web.dto.FlashSaleSlotResponse;
import backend.flashsale.adapter.in.web.dto.UpsertFlashSaleRequest;
import backend.flashsale.application.port.in.command.UpsertFlashSaleSlotCommand;
import backend.flashsale.domain.model.FlashSaleSlot;
import backend.flashsale.domain.model.FlashSaleSlotStatus;
import backend.flashsale.domain.service.FlashSaleSchedulePolicy;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.List;

final class FlashSaleWebMapper {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final DateTimeFormatter CLOCK = DateTimeFormatter.ofPattern("HH:mm").withZone(BUSINESS_ZONE);

    private FlashSaleWebMapper() {
    }

    static FlashSaleSlotResponse toResponse(FlashSaleSlot slot) {
        Instant now = Instant.now();
        FlashSaleSlotStatus status = FlashSaleSchedulePolicy.status(slot, now);
        long remaining = FlashSaleSchedulePolicy.remainingSeconds(slot, now);
        Instant clockSource = status == FlashSaleSlotStatus.LIVE ? slot.startsAt() : slot.startsAt();
        return new FlashSaleSlotResponse(
                slot.id(),
                slot.title(),
                slot.startsAt() == null ? null : slot.startsAt().toString(),
                slot.endsAt() == null ? null : slot.endsAt().toString(),
                slot.active(),
                status.name(),
                remaining,
                clockSource == null ? "--:--" : CLOCK.format(clockSource),
                slot.items().stream()
                        .map(i -> new FlashSaleItemResponse(
                                i.id(),
                                i.productId(),
                                i.flashPrice(),
                                i.sortOrder(),
                                i.quantity(),
                                i.soldQuantity(),
                                i.remaining()
                        ))
                        .toList()
        );
    }

    static UpsertFlashSaleSlotCommand toCommand(UpsertFlashSaleRequest request) {
        List<UpsertFlashSaleSlotCommand.FlashSaleItemInput> items = new ArrayList<>();
        if (request.items() != null) {
            int idx = 0;
            for (UpsertFlashSaleRequest.Item item : request.items()) {
                items.add(new UpsertFlashSaleSlotCommand.FlashSaleItemInput(
                        item.productId(),
                        item.flashPrice() == null ? 0L : item.flashPrice(),
                        item.sortOrder() == null ? idx : item.sortOrder(),
                        item.quantity() == null || item.quantity() < 1 ? 10 : item.quantity()
                ));
                idx++;
            }
        }
        return new UpsertFlashSaleSlotCommand(
                request.title(),
                parseInstant(request.startsAt()),
                parseInstant(request.endsAt()),
                Boolean.TRUE.equals(request.active()),
                items
        );
    }

    private static Instant parseInstant(String raw) {
        if (raw == null || raw.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Thoi gian flash sale khong hop le");
        }
        String value = raw.trim();
        try {
            return Instant.parse(value);
        } catch (DateTimeParseException ignored) {
            // fall through
        }
        try {
            return LocalDateTime.parse(value).atZone(BUSINESS_ZONE).toInstant();
        } catch (DateTimeParseException ignored) {
            // fall through
        }
        try {
            return LocalDateTime.parse(value, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm"))
                    .atZone(BUSINESS_ZONE)
                    .toInstant();
        } catch (DateTimeParseException ex) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Thoi gian flash sale khong hop le");
        }
    }
}
