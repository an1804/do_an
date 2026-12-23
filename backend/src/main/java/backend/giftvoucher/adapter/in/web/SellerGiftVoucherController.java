package backend.giftvoucher.adapter.in.web;

import backend.giftvoucher.adapter.in.web.dto.CustomerGiftVoucherResponse;
import backend.giftvoucher.application.port.in.ListCustomerGiftVouchersUseCase;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/gift-vouchers")
public class SellerGiftVoucherController {

    private final ListCustomerGiftVouchersUseCase listCustomerGiftVouchersUseCase;

    public SellerGiftVoucherController(ListCustomerGiftVouchersUseCase listCustomerGiftVouchersUseCase) {
        this.listCustomerGiftVouchersUseCase = listCustomerGiftVouchersUseCase;
    }

    @GetMapping("/by-phone")
    public List<CustomerGiftVoucherResponse> listByPhone(@RequestParam String phone) {
        return listCustomerGiftVouchersUseCase.listUsableByPhone(phone).stream()
                .map(GiftVoucherWebMapper::toIssuedResponse)
                .toList();
    }
}
