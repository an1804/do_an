package backend.order.application.port.in;

import backend.order.application.port.in.command.CreateOrderCommand;
import backend.order.domain.model.ShopOrder;

public interface CreateOrderUseCase {
    ShopOrder create(CreateOrderCommand command);
}
