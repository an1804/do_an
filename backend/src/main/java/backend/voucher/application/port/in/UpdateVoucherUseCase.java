package backend.voucher.application.port.in;

import backend.voucher.application.port.in.command.UpsertVoucherCommand;
import backend.voucher.domain.model.Voucher;

public interface UpdateVoucherUseCase {
    Voucher update(Long id, UpsertVoucherCommand command);
}
