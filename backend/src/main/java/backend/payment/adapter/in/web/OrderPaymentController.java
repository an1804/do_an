package backend.payment.adapter.in.web;

import backend.order.application.port.in.query.GetOrderByCodeUseCase;
import backend.payment.adapter.in.web.dto.OrderPaymentResponse;
import backend.payment.application.port.in.query.GetOrderPaymentInfoUseCase;
import backend.payment.domain.model.OrderPaymentInfo;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class OrderPaymentController {

    private final GetOrderPaymentInfoUseCase getOrderPaymentInfoUseCase;
    private final GetOrderByCodeUseCase getOrderByCodeUseCase;

    public OrderPaymentController(
            GetOrderPaymentInfoUseCase getOrderPaymentInfoUseCase,
            GetOrderByCodeUseCase getOrderByCodeUseCase
    ) {
        this.getOrderPaymentInfoUseCase = getOrderPaymentInfoUseCase;
        this.getOrderByCodeUseCase = getOrderByCodeUseCase;
    }

    @GetMapping("/api/orders/{code}/payment")
    public OrderPaymentResponse payment(
            @PathVariable String code,
            @RequestParam(required = false) String phone,
            Authentication authentication
    ) {
        String email = authentication == null ? null : authentication.getName();
        String role = roleOf(authentication);
        getOrderByCodeUseCase.getVisibleByCode(code, email, role, phone);
        OrderPaymentInfo info = getOrderPaymentInfoUseCase.getPaymentInfo(code);
        return OrderPaymentResponse.builder()
                .orderCode(info.orderCode())
                .amount(info.amount())
                .paymentMethod(info.paymentMethod())
                .paid(info.paid())
                .bankName(info.bankName())
                .bankCode(info.bankCode())
                .accountNumber(info.accountNumber())
                .accountName(info.accountName())
                .transferContent(info.transferContent())
                .qrImageUrl(info.qrImageUrl())
                .status(info.status())
                .expiresAt(info.expiresAt())
                .build();
    }

    private static String roleOf(Authentication authentication) {
        if (authentication == null || authentication.getAuthorities() == null) {
            return "";
        }
        for (GrantedAuthority authority : authentication.getAuthorities()) {
            String value = authority.getAuthority();
            if (value != null && value.startsWith("ROLE_")) {
                return value.substring("ROLE_".length());
            }
        }
        return "";
    }
}
