package backend.voucher.adapter.out.persistence;

import backend.voucher.adapter.out.persistence.entity.VoucherEntity;
import backend.voucher.adapter.out.persistence.repository.VoucherJpaRepository;
import backend.voucher.application.port.out.VoucherPort;
import backend.voucher.domain.model.Voucher;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class VoucherPersistenceAdapter implements VoucherPort {

    private final VoucherJpaRepository voucherJpaRepository;

    public VoucherPersistenceAdapter(VoucherJpaRepository voucherJpaRepository) {
        this.voucherJpaRepository = voucherJpaRepository;
    }

    @Override
    public List<Voucher> findAll() {
        return voucherJpaRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(VoucherPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public List<Voucher> findActive() {
        return voucherJpaRepository.findByActiveTrueAndRemainingQuantityGreaterThanOrderByCreatedAtDesc(0).stream()
                .map(VoucherPersistenceMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<Voucher> findByCode(String code) {
        return voucherJpaRepository.findByCodeIgnoreCase(code).map(VoucherPersistenceMapper::toDomain);
    }

    @Override
    public Optional<Voucher> findById(Long id) {
        return voucherJpaRepository.findById(id).map(VoucherPersistenceMapper::toDomain);
    }

    @Override
    public boolean existsByCode(String code) {
        return voucherJpaRepository.existsByCodeIgnoreCase(code);
    }

    @Override
    public Voucher save(Voucher voucher) {
        VoucherEntity entity = voucher.id() == null
                ? new VoucherEntity()
                : voucherJpaRepository.findById(voucher.id()).orElseGet(VoucherEntity::new);
        VoucherPersistenceMapper.apply(entity, voucher);
        return VoucherPersistenceMapper.toDomain(voucherJpaRepository.save(entity));
    }

    @Override
    public boolean tryConsumeOne(String code) {
        return voucherJpaRepository.tryConsumeOne(code) > 0;
    }

    @Override
    @org.springframework.transaction.annotation.Transactional
    public boolean releaseOne(String code) {
        if (code == null || code.isBlank()) {
            return false;
        }
        return voucherJpaRepository.releaseOne(code.trim()) > 0;
    }

    @Override
    public void deleteById(Long id) {
        voucherJpaRepository.deleteById(id);
    }
}
