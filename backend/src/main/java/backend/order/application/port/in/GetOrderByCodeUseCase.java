package backend.order.application.port.in;

import backend.order.domain.model.ShopOrder;

public interface GetOrderByCodeUseCase {
    ShopOrder getByCode(String code);
}
