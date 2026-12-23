package backend.payment.application.port.out;

import backend.payment.application.port.out.model.SepayIncomingPayment;
import backend.payment.application.port.out.model.SepayIncomingPaymentQuery;

import java.util.Optional;

public interface FindSepayIncomingPaymentPort {

    Optional<SepayIncomingPayment> findIncomingPayment(SepayIncomingPaymentQuery query);
}
