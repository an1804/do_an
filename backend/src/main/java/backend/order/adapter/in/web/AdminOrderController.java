package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.OrderResponse;
import backend.order.adapter.in.web.dto.UpdateOrderStatusRequest;
import backend.order.application.port.in.UpdateAdminOrderStatusUseCase;
import backend.order.application.port.in.query.ListAdminOrdersUseCase;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/orders")
public class AdminOrderController {

    private final ListAdminOrdersUseCase listAdminOrdersUseCase;
    private final UpdateAdminOrderStatusUseCase updateAdminOrderStatusUseCase;

    public AdminOrderController(
            ListAdminOrdersUseCase listAdminOrdersUseCase,
            UpdateAdminOrderStatusUseCase updateAdminOrderStatusUseCase
    ) {
        this.listAdminOrdersUseCase = listAdminOrdersUseCase;
        this.updateAdminOrderStatusUseCase = updateAdminOrderStatusUseCase;
    }

    @GetMapping
    public List<OrderResponse> list(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String deliveryType,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category
    ) {
        return listAdminOrdersUseCase.listAll(status, deliveryType, q, category).stream()
                .map(OrderWebMapper::toResponse)
                .toList();
    }

    @PutMapping("/{code}/status")
    public OrderResponse updateStatus(
            @PathVariable String code,
            @RequestBody @Valid UpdateOrderStatusRequest request
    ) {
        return OrderWebMapper.toResponse(updateAdminOrderStatusUseCase.updateStatus(code, request.getStatus()));
    }
}
