package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.OrderResponse;
import backend.order.adapter.in.web.dto.UpdateOrderStatusRequest;
import backend.order.application.port.in.query.ListSellerOrdersUseCase;
import backend.order.application.port.in.UpdateSellerOrderStatusUseCase;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/orders")
public class SellerOrderController {

    private final ListSellerOrdersUseCase listSellerOrdersUseCase;
    private final UpdateSellerOrderStatusUseCase updateSellerOrderStatusUseCase;

    public SellerOrderController(
            ListSellerOrdersUseCase listSellerOrdersUseCase,
            UpdateSellerOrderStatusUseCase updateSellerOrderStatusUseCase
    ) {
        this.listSellerOrdersUseCase = listSellerOrdersUseCase;
        this.updateSellerOrderStatusUseCase = updateSellerOrderStatusUseCase;
    }

    @GetMapping
    public List<OrderResponse> list(
            Authentication authentication,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String deliveryType,
            @RequestParam(required = false) String mine,
            @RequestParam(required = false) String category
    ) {
        return listSellerOrdersUseCase.list(authentication.getName(), status, deliveryType, mine, category).stream()
                .map(OrderWebMapper::toResponse)
                .toList();
    }

    @PutMapping("/{code}/status")
    public OrderResponse updateStatus(
            Authentication authentication,
            @PathVariable String code,
            @RequestBody @Valid UpdateOrderStatusRequest request
    ) {
        return OrderWebMapper.toResponse(
                updateSellerOrderStatusUseCase.updateStatus(authentication.getName(), code, request.getStatus())
        );
    }
}
