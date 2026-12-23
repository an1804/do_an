package backend.flashsale.domain.service;

import backend.flashsale.domain.model.FlashSaleSlot;
import backend.flashsale.domain.model.FlashSaleSlotStatus;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class FlashSaleSchedulePolicyTest {

    @Test
    void classifiesLiveUpcomingEnded() {
        Instant now = Instant.parse("2026-11-07T03:00:00Z");
        FlashSaleSlot live = slot(1L, "A", Instant.parse("2026-11-07T02:00:00Z"), Instant.parse("2026-11-07T04:00:00Z"));
        FlashSaleSlot upcoming = slot(2L, "B", Instant.parse("2026-11-07T05:00:00Z"), Instant.parse("2026-11-07T06:00:00Z"));
        FlashSaleSlot ended = slot(3L, "C", Instant.parse("2026-11-07T00:00:00Z"), Instant.parse("2026-11-07T01:00:00Z"));

        assertEquals(FlashSaleSlotStatus.LIVE, FlashSaleSchedulePolicy.status(live, now));
        assertEquals(FlashSaleSlotStatus.UPCOMING, FlashSaleSchedulePolicy.status(upcoming, now));
        assertEquals(FlashSaleSlotStatus.ENDED, FlashSaleSchedulePolicy.status(ended, now));
    }

    @Test
    void timelineOrdersLiveThenUpcoming() {
        Instant now = Instant.parse("2026-11-07T03:00:00Z");
        FlashSaleSlot live = slot(1L, "Live", Instant.parse("2026-11-07T02:00:00Z"), Instant.parse("2026-11-07T04:00:00Z"));
        FlashSaleSlot later = slot(2L, "Later", Instant.parse("2026-11-07T06:00:00Z"), Instant.parse("2026-11-07T07:00:00Z"));
        FlashSaleSlot soon = slot(3L, "Soon", Instant.parse("2026-11-07T05:00:00Z"), Instant.parse("2026-11-07T06:00:00Z"));
        List<FlashSaleSlot> timeline = FlashSaleSchedulePolicy.timeline(List.of(later, soon, live), now, 5);
        assertEquals(List.of(1L, 3L, 2L), timeline.stream().map(FlashSaleSlot::id).toList());
    }

    private static FlashSaleSlot slot(Long id, String title, Instant start, Instant end) {
        return new FlashSaleSlot(id, title, start, end, true, start, List.of());
    }
}
