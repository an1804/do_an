package backend.voucher.application.service;

import backend.membership.application.port.out.MembershipPort;
import backend.shared.exception.CatalogException;
import backend.voucher.application.port.in.CreateVoucherUseCase;
import backend.voucher.application.port.in.DeleteVoucherUseCase;
import backend.voucher.application.port.in.ListActiveVouchersUseCase;
import backend.voucher.application.port.in.ListAllVouchersUseCase;
import backend.voucher.application.port.in.ResolveVoucherDiscountUseCase;
import backend.voucher.application.port.in.UpdateVoucherUseCase;
import backend.voucher.application.port.in.command.UpsertVoucherCommand;
import backend.voucher.application.port.out.VoucherPort;
import backend.voucher.domain.model.DiscountType;
import backend.voucher.domain.model.Voucher;
import backend.voucher.domain.service.VoucherDiscountPolicy;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class VoucherUseCaseService implements
        ListActiveVouchersUseCase,
        ListAllVouchersUseCase,
        CreateVoucherUseCase,
        UpdateVoucherUseCase,
        DeleteVoucherUseCase,
        ResolveVoucherDiscountUseCase {

    private final VoucherPort voucherPort;
    private final MembershipPort membershipPort;

    public VoucherUseCaseService(VoucherPort voucherPort, MembershipPort membershipPort) {
        this.voucherPort = voucherPort;
        this.membershipPort = membershipPort;
    }

    @Override
    public List<Voucher> listActive() {
        Instant now = Instant.now();
        return voucherPort.findActive().stream()
                .filter(voucher -> VoucherDiscountPolicy.isCurrentlyActive(voucher, now))
                .toList();
    }

    @Override
    public List<Voucher> listActiveForTier(String membershipTierCode) {
        String tier = membershipTierCode == null || membershipTierCode.isBlank()
                ? "STANDARD"
                : membershipTierCode.trim().toUpperCase(Locale.ROOT);
        return listActive().stream()
                .filter(voucher -> VoucherDiscountPolicy.isTierAllowed(voucher, tier))
                .toList();
    }

    @Override
    public List<Voucher> listAll() {
        return voucherPort.findAll();
    }

    @Override
    @Transactional
    public Voucher create(UpsertVoucherCommand command) {
        Voucher draft = toDomain(null, command, command.totalQuantity());
        String code = draft.code();
        if (voucherPort.existsByCode(code)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ma voucher da ton tai");
        }
        return voucherPort.save(draft);
    }

    @Override
    @Transactional
    public Voucher update(Long id, UpsertVoucherCommand command) {
        Voucher existing = voucherPort.findById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay voucher"));
        Voucher draft = toDomain(existing.id(), command, existing.remainingQuantity());
        if (!existing.code().equalsIgnoreCase(draft.code()) && voucherPort.existsByCode(draft.code())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ma voucher da ton tai");
        }
        int used = Math.max(0, existing.totalQuantity() - existing.remainingQuantity());
        int newTotal = draft.totalQuantity();
        int newRemaining = Math.max(0, newTotal - used);
        return voucherPort.save(new Voucher(
                existing.id(),
                draft.code(),
                draft.title(),
                draft.description(),
                draft.discountType(),
                draft.discountValue(),
                draft.maxDiscount(),
                draft.minOrderAmount(),
                newTotal,
                newRemaining,
                draft.startsAt(),
                draft.endsAt(),
                draft.active(),
                existing.createdAt(),
                draft.allowedTierCodes()
        ));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        voucherPort.findById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay voucher"));
        voucherPort.deleteById(id);
    }

    @Override
    @Transactional
    public long resolveDiscount(String voucherCode, long subtotal, String customerPhone) {
        if (voucherCode == null || voucherCode.isBlank()) {
            return 0L;
        }
        String code = voucherCode.trim().toUpperCase(Locale.ROOT);
        Voucher voucher = voucherPort.findByCode(code)
                .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "Ma giam khong hop le"));
        if (!VoucherDiscountPolicy.isCurrentlyActive(voucher, Instant.now())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ma giam khong con hieu luc");
        }
        if (voucher.remainingQuantity() < 1) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ma giam da het luot su dung");
        }
        if (subtotal < voucher.minOrderAmount()) {
            throw new CatalogException(
                    HttpStatus.BAD_REQUEST,
                    "Don toi thieu " + voucher.minOrderAmount() + "d de dung ma " + voucher.code()
            );
        }
        assertTierEligible(voucher, customerPhone);
        long discount = VoucherDiscountPolicy.calculateDiscount(voucher, subtotal);
        if (discount > 0 && !voucherPort.tryConsumeOne(code)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ma giam da het luot su dung");
        }
        return discount;
    }

    @Override
    @Transactional
    public void releaseConsumed(String voucherCode) {
        if (voucherCode == null || voucherCode.isBlank()) {
            return;
        }
        voucherPort.releaseOne(voucherCode.trim().toUpperCase(Locale.ROOT));
    }

    private void assertTierEligible(Voucher voucher, String customerPhone) {
        if (voucher.allowedTierCodes() == null || voucher.allowedTierCodes().isEmpty()) {
            return;
        }
        String digits = customerPhone == null ? "" : customerPhone.replaceAll("\\D", "");
        if (digits.isBlank()) {
            throw new CatalogException(
                    HttpStatus.BAD_REQUEST,
                    "Ma " + voucher.code() + " chi danh cho hang thanh vien — vui long nhap SĐT tai khoan"
            );
        }
        String tierCode = membershipPort.findProfileByPhone(digits)
                .map(p -> p.tierCode())
                .orElse("STANDARD");
        if (!VoucherDiscountPolicy.isTierAllowed(voucher, tierCode)) {
            throw new CatalogException(
                    HttpStatus.BAD_REQUEST,
                    "Ma " + voucher.code() + " khong ap dung cho hang " + tierCode
                            + " (chi: " + String.join("/", voucher.allowedTierCodes()) + ")"
            );
        }
    }

    private static Voucher toDomain(Long id, UpsertVoucherCommand command, int remainingQuantity) {
        String code = required(command.code(), "Ma voucher khong duoc de trong").trim().toUpperCase(Locale.ROOT);
        String title = required(command.title(), "Tieu de voucher khong duoc de trong").trim();
        String description = command.description() == null ? "" : command.description().trim();
        DiscountType type;
        try {
            type = DiscountType.valueOf(required(command.discountType(), "Loai giam gia khong hop le")
                    .trim()
                    .toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Loai giam gia khong hop le (FIXED|PERCENT)");
        }
        if (command.discountValue() < 1) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Gia tri giam khong hop le");
        }
        if (type == DiscountType.PERCENT && command.discountValue() > 100) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Phan tram giam khong hop le");
        }
        if (command.minOrderAmount() < 0) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Don toi thieu khong hop le");
        }
        if (command.totalQuantity() < 1) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So luong voucher phai >= 1");
        }
        Long maxDiscount = command.maxDiscount();
        if (maxDiscount != null && maxDiscount < 1) {
            maxDiscount = null;
        }
        int remaining = Math.min(Math.max(0, remainingQuantity), command.totalQuantity());
        if (id == null) {
            remaining = command.totalQuantity();
        }
        return new Voucher(
                id,
                code,
                title,
                description,
                type,
                command.discountValue(),
                maxDiscount,
                command.minOrderAmount(),
                command.totalQuantity(),
                remaining,
                command.startsAt(),
                command.endsAt(),
                command.active(),
                Instant.now(),
                normalizeTierCodes(command.allowedTierCodes())
        );
    }

    private static List<String> normalizeTierCodes(List<String> raw) {
        if (raw == null || raw.isEmpty()) {
            return List.of();
        }
        Set<String> unique = new LinkedHashSet<>();
        for (String item : raw) {
            if (item == null || item.isBlank()) {
                continue;
            }
            unique.add(item.trim().toUpperCase(Locale.ROOT));
        }
        return new ArrayList<>(unique);
    }

    private static String required(String value, String message) {
        if (value == null || value.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, message);
        }
        return value;
    }
}
