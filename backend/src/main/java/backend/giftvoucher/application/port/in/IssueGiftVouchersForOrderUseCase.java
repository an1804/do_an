package backend.giftvoucher.application.port.in;

import backend.order.domain.model.ShopOrder;

import java.util.List;

public interface IssueGiftVouchersForOrderUseCase {
    List<String> issueIfEligible(ShopOrder order);
}
