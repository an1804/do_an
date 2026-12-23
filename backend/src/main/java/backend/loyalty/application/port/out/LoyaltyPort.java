package backend.loyalty.application.port.out;

import backend.loyalty.domain.model.LoyaltyBalance;
import backend.loyalty.domain.model.LoyaltySettings;

import java.util.Optional;

public interface LoyaltyPort {
    LoyaltySettings getSettings();

    LoyaltySettings saveSettings(LoyaltySettings settings);

    Optional<LoyaltyBalance> findBalanceByEmail(String email);

    Optional<LoyaltyBalance> findBalanceByPhone(String phone);

    void creditByPhone(String phone, long points);

    boolean tryDebitByPhone(String phone, long points);
}
