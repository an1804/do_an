package backend.voucher.application.port.out;

import backend.voucher.domain.model.Voucher;

import java.util.List;
import java.util.Optional;

public interface VoucherPort {
    List<Voucher> findAll();

    List<Voucher> findActive();

    Optional<Voucher> findByCode(String code);

    Optional<Voucher> findById(Long id);

    boolean existsByCode(String code);

    Voucher save(Voucher voucher);

    /**
     * Atomically decrements remaining_quantity when stock remains.
     * @return true if one unit was consumed
     */
    boolean tryConsumeOne(String code);

    /** Returns one consumed use when an order is cancelled. */
    boolean releaseOne(String code);

    void deleteById(Long id);
}
