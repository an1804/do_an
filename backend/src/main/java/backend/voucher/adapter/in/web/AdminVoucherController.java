package backend.voucher.adapter.in.web;

import backend.voucher.adapter.in.web.dto.UpsertVoucherRequest;
import backend.voucher.adapter.in.web.dto.VoucherResponse;
import backend.voucher.application.port.in.CreateVoucherUseCase;
import backend.voucher.application.port.in.DeleteVoucherUseCase;
import backend.voucher.application.port.in.ListAllVouchersUseCase;
import backend.voucher.application.port.in.UpdateVoucherUseCase;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/vouchers")
public class AdminVoucherController {

    private final ListAllVouchersUseCase listAllVouchersUseCase;
    private final CreateVoucherUseCase createVoucherUseCase;
    private final UpdateVoucherUseCase updateVoucherUseCase;
    private final DeleteVoucherUseCase deleteVoucherUseCase;

    public AdminVoucherController(
            ListAllVouchersUseCase listAllVouchersUseCase,
            CreateVoucherUseCase createVoucherUseCase,
            UpdateVoucherUseCase updateVoucherUseCase,
            DeleteVoucherUseCase deleteVoucherUseCase
    ) {
        this.listAllVouchersUseCase = listAllVouchersUseCase;
        this.createVoucherUseCase = createVoucherUseCase;
        this.updateVoucherUseCase = updateVoucherUseCase;
        this.deleteVoucherUseCase = deleteVoucherUseCase;
    }

    @GetMapping
    public List<VoucherResponse> list() {
        return listAllVouchersUseCase.listAll().stream()
                .map(VoucherWebMapper::toResponse)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VoucherResponse create(@RequestBody @Valid UpsertVoucherRequest request) {
        return VoucherWebMapper.toResponse(createVoucherUseCase.create(VoucherWebMapper.toCommand(request)));
    }

    @PutMapping("/{id}")
    public VoucherResponse update(@PathVariable Long id, @RequestBody @Valid UpsertVoucherRequest request) {
        return VoucherWebMapper.toResponse(updateVoucherUseCase.update(id, VoucherWebMapper.toCommand(request)));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        deleteVoucherUseCase.delete(id);
    }
}
