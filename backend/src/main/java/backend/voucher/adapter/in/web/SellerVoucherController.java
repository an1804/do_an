package backend.voucher.adapter.in.web;

import backend.voucher.adapter.in.web.dto.VoucherResponse;
import backend.voucher.application.port.in.ListActiveVouchersUseCase;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/vouchers")
public class SellerVoucherController {

    private final ListActiveVouchersUseCase listActiveVouchersUseCase;

    public SellerVoucherController(ListActiveVouchersUseCase listActiveVouchersUseCase) {
        this.listActiveVouchersUseCase = listActiveVouchersUseCase;
    }

    @GetMapping("/active")
    public List<VoucherResponse> listActive() {
        return listActiveVouchersUseCase.listActive().stream()
                .map(VoucherWebMapper::toResponse)
                .toList();
    }
}
