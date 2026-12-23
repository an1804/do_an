package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.CreatePosSaleItemRequest;
import backend.order.adapter.in.web.dto.CreatePosSaleRequest;
import backend.order.adapter.in.web.dto.OrderResponse;
import backend.order.application.port.in.CreatePosSaleUseCase;
import backend.order.application.port.in.command.CreatePosSaleCommand;
import backend.order.application.port.in.command.CreatePosSaleItemCommand;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/pos")
public class SellerPosController {

    private final CreatePosSaleUseCase createPosSaleUseCase;

    public SellerPosController(CreatePosSaleUseCase createPosSaleUseCase) {
        this.createPosSaleUseCase = createPosSaleUseCase;
    }

    @PostMapping("/sales")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse createSale(
            Authentication authentication,
            @RequestBody @Valid CreatePosSaleRequest request
    ) {
        List<CreatePosSaleItemCommand> items = request.getItems().stream()
                .map(SellerPosController::toItemCommand)
                .toList();
        return OrderWebMapper.toResponse(createPosSaleUseCase.createPosSale(new CreatePosSaleCommand(
                authentication.getName(),
                request.getPaymentMethod(),
                request.getCustomerTitle(),
                request.getCustomerName(),
                request.getCustomerPhone(),
                request.getStoreName(),
                request.getVoucherCode(),
                items
        )));
    }

    private static CreatePosSaleItemCommand toItemCommand(CreatePosSaleItemRequest request) {
        return new CreatePosSaleItemCommand(request.getVariantId(), request.getQuantity());
    }
}
