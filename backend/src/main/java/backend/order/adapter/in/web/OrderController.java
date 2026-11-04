package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.CreateOrderRequest;
import backend.order.adapter.in.web.dto.OrderResponse;
import backend.order.application.port.in.CreateOrderUseCase;
import backend.order.application.port.in.GetOrderByCodeUseCase;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final CreateOrderUseCase createOrderUseCase;
    private final GetOrderByCodeUseCase getOrderByCodeUseCase;

    public OrderController(
            CreateOrderUseCase createOrderUseCase,
            GetOrderByCodeUseCase getOrderByCodeUseCase
    ) {
        this.createOrderUseCase = createOrderUseCase;
        this.getOrderByCodeUseCase = getOrderByCodeUseCase;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse create(@RequestBody @Valid CreateOrderRequest request) {
        return OrderWebMapper.toResponse(createOrderUseCase.create(OrderWebMapper.toCommand(request)));
    }

    @GetMapping("/{code}")
    public OrderResponse getByCode(@PathVariable String code) {
        return OrderWebMapper.toResponse(getOrderByCodeUseCase.getByCode(code));
    }
}
