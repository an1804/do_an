package backend.payment.application.port.in.query;

import backend.payment.domain.model.OrderPaymentInfo;

public interface GetOrderPaymentInfoUseCase {
    OrderPaymentInfo getPaymentInfo(String orderCode);
}
