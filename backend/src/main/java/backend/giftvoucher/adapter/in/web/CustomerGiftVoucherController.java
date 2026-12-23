package backend.giftvoucher.adapter.in.web;

import backend.giftvoucher.adapter.in.web.dto.CustomerGiftVoucherResponse;
import backend.giftvoucher.application.port.in.ListCustomerGiftVouchersUseCase;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/customer/gift-vouchers")
public class CustomerGiftVoucherController {

    private final ListCustomerGiftVouchersUseCase listCustomerGiftVouchersUseCase;

    public CustomerGiftVoucherController(ListCustomerGiftVouchersUseCase listCustomerGiftVouchersUseCase) {
        this.listCustomerGiftVouchersUseCase = listCustomerGiftVouchersUseCase;
    }

    @GetMapping
    public List<CustomerGiftVoucherResponse> list(Authentication authentication) {
        return listCustomerGiftVouchersUseCase.listForEmail(authentication.getName()).stream()
                .map(GiftVoucherWebMapper::toIssuedResponse)
                .toList();
    }
}
