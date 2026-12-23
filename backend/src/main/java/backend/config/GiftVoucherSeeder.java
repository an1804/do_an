package backend.config;

import backend.giftvoucher.application.port.out.GiftVoucherPort;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Component
@Order(5)
public class GiftVoucherSeeder implements CommandLineRunner {

    private static final String DEFAULT_NAME = "Mua điện thoại tặng phiếu phụ kiện 300K";

    private final GiftVoucherPort giftVoucherPort;

    public GiftVoucherSeeder(GiftVoucherPort giftVoucherPort) {
        this.giftVoucherPort = giftVoucherPort;
    }

    @Override
    @Transactional
    public void run(String... args) {
        boolean exists = giftVoucherPort.findAllCampaigns().stream()
                .anyMatch(c -> DEFAULT_NAME.equalsIgnoreCase(c.name()));
        if (exists) {
            return;
        }
        giftVoucherPort.saveCampaign(new GiftVoucherCampaign(
                null,
                DEFAULT_NAME,
                "Hoàn tất đơn có điện thoại → nhận phiếu 300.000đ mua phụ kiện, hiệu lực 30 ngày",
                "phone",
                "accessory",
                java.util.List.of(),
                300_000L,
                30,
                true,
                Instant.now()
        ));
    }
}
