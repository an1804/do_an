package backend.voucher.adapter.in.web;

import backend.membership.application.port.out.MembershipPort;
import backend.voucher.adapter.in.web.dto.VoucherResponse;
import backend.voucher.application.port.in.ListActiveVouchersUseCase;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/vouchers")
public class PublicVoucherController {

    private final ListActiveVouchersUseCase listActiveVouchersUseCase;
    private final MembershipPort membershipPort;

    public PublicVoucherController(
            ListActiveVouchersUseCase listActiveVouchersUseCase,
            MembershipPort membershipPort
    ) {
        this.listActiveVouchersUseCase = listActiveVouchersUseCase;
        this.membershipPort = membershipPort;
    }

    @GetMapping("/active")
    public List<VoucherResponse> listActive(Authentication authentication) {
        String tierCode = resolveTierCode(authentication);
        return listActiveVouchersUseCase.listActiveForTier(tierCode).stream()
                .map(VoucherWebMapper::toResponse)
                .toList();
    }

    private String resolveTierCode(Authentication authentication) {
        if (authentication == null || authentication.getName() == null || authentication.getName().isBlank()) {
            return "STANDARD";
        }
        return membershipPort.findProfileByEmail(authentication.getName())
                .map(p -> p.tierCode() == null || p.tierCode().isBlank() ? "STANDARD" : p.tierCode())
                .orElse("STANDARD");
    }
}
