package backend.giftvoucher.application.port.in;

import backend.giftvoucher.domain.model.CustomerGiftVoucher;

import java.util.List;

public interface ListCustomerGiftVouchersUseCase {
    List<CustomerGiftVoucher> listForEmail(String email);

    List<CustomerGiftVoucher> listUsableByPhone(String phone);
}
