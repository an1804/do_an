package backend.voucher.application.port.in;

import backend.voucher.domain.model.Voucher;

import java.util.List;

public interface ListActiveVouchersUseCase {
    List<Voucher> listActive();

    /** Active vouchers visible for a membership tier (null/blank → STANDARD). */
    List<Voucher> listActiveForTier(String membershipTierCode);
}
