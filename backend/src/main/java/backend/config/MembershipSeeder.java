package backend.config;

import backend.membership.adapter.out.persistence.entity.MembershipTierEntity;
import backend.membership.adapter.out.persistence.repository.MembershipTierJpaRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class MembershipSeeder implements CommandLineRunner {

    private final MembershipTierJpaRepository tierJpaRepository;

    public MembershipSeeder(MembershipTierJpaRepository tierJpaRepository) {
        this.tierJpaRepository = tierJpaRepository;
    }

    @Override
    public void run(String... args) {
        seed("STANDARD", "Đồng", 0L, "1.00", 0, "STANDARD");
        seed("SILVER", "Bạc", 20_000_000L, "1.50", 1, "SILVER");
        seed("GOLD", "Vàng (VIP)", 50_000_000L, "2.00", 2, "VIP");
        seed("DIAMOND", "Kim Cương (VIP)", 100_000_000L, "3.00", 3, "VIP");
    }

    private void seed(String code, String label, long minSpent, String multiplier, int sortOrder, String badge) {
        MembershipTierEntity entity = tierJpaRepository.findByCodeIgnoreCase(code).orElseGet(MembershipTierEntity::new);
        boolean isNew = entity.getId() == null;
        entity.setCode(code);
        entity.setLabel(label);
        if (isNew) {
            entity.setMinLifetimeSpent(minSpent);
            entity.setEarnMultiplier(new BigDecimal(multiplier));
            entity.setSortOrder(sortOrder);
            entity.setBadge(badge);
            entity.setActive(true);
        } else if ("STANDARD".equals(code) && (entity.getLabel() == null || entity.getLabel().equals("Thành viên"))) {
            entity.setLabel(label);
        }
        tierJpaRepository.save(entity);
    }
}
