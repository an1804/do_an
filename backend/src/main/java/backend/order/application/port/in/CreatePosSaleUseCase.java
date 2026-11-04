package backend.order.application.port.in;

import backend.order.application.port.in.command.CreatePosSaleCommand;
import backend.order.domain.model.ShopOrder;

public interface CreatePosSaleUseCase {
    ShopOrder createPosSale(CreatePosSaleCommand command);
}
