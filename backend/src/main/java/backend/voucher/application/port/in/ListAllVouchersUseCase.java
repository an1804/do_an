package backend.voucher.application.port.in;

import backend.voucher.domain.model.Voucher;

import java.util.List;

public interface ListAllVouchersUseCase {
    List<Voucher> listAll();
}
