package backend.order.adapter.in.schedule;

import backend.order.application.port.in.ExpireUnpaidQrOrdersUseCase;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class UnpaidQrExpiryScheduler {

    private static final Logger log = LoggerFactory.getLogger(UnpaidQrExpiryScheduler.class);

    private final ExpireUnpaidQrOrdersUseCase expireUnpaidQrOrdersUseCase;

    public UnpaidQrExpiryScheduler(ExpireUnpaidQrOrdersUseCase expireUnpaidQrOrdersUseCase) {
        this.expireUnpaidQrOrdersUseCase = expireUnpaidQrOrdersUseCase;
    }

    @Scheduled(fixedDelayString = "${app.sepay.payment-expiration-poll-ms:15000}")
    public void expireUnpaidQrOrders() {
        try {
            int cancelled = expireUnpaidQrOrdersUseCase.expireUnpaidQrOrders();
            if (cancelled > 0) {
                log.info("Cancelled {} unpaid QR orders after payment timeout", cancelled);
            }
        } catch (RuntimeException ex) {
            log.warn("Unpaid QR expiry job failed", ex);
        }
    }
}
