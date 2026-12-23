package backend.membership.application.port.in;

import java.math.BigDecimal;

public interface GetEarnMultiplierUseCase {
    BigDecimal multiplierForPhone(String phone);
}
