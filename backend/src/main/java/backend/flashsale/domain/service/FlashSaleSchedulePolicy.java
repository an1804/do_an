package backend.flashsale.domain.service;

import backend.flashsale.domain.model.FlashSaleSlot;
import backend.flashsale.domain.model.FlashSaleSlotStatus;

import java.time.Instant;
import java.util.Comparator;
import java.util.List;

public final class FlashSaleSchedulePolicy {

    private FlashSaleSchedulePolicy() {
    }

    public static FlashSaleSlotStatus status(FlashSaleSlot slot, Instant now) {
        if (slot == null || !slot.active()) {
            return FlashSaleSlotStatus.ENDED;
        }
        Instant anchor = now == null ? Instant.now() : now;
        if (slot.endsAt() != null && !anchor.isBefore(slot.endsAt())) {
            return FlashSaleSlotStatus.ENDED;
        }
        if (slot.startsAt() != null && anchor.isBefore(slot.startsAt())) {
            return FlashSaleSlotStatus.UPCOMING;
        }
        return FlashSaleSlotStatus.LIVE;
    }

    public static long remainingSeconds(FlashSaleSlot slot, Instant now) {
        Instant anchor = now == null ? Instant.now() : now;
        FlashSaleSlotStatus st = status(slot, anchor);
        Instant target = st == FlashSaleSlotStatus.LIVE ? slot.endsAt() : slot.startsAt();
        if (target == null) {
            return 0L;
        }
        long ms = target.toEpochMilli() - anchor.toEpochMilli();
        return Math.max(0L, ms / 1000L);
    }

    /** LIVE first, then upcoming by start time. Ended excluded. */
    public static List<FlashSaleSlot> timeline(List<FlashSaleSlot> slots, Instant now, int limit) {
        Instant anchor = now == null ? Instant.now() : now;
        return slots.stream()
                .filter(FlashSaleSlot::active)
                .filter(s -> status(s, anchor) != FlashSaleSlotStatus.ENDED)
                .sorted(Comparator
                        .comparing((FlashSaleSlot s) -> status(s, anchor) == FlashSaleSlotStatus.LIVE ? 0 : 1)
                        .thenComparing(FlashSaleSlot::startsAt))
                .limit(Math.max(1, limit))
                .toList();
    }
}
