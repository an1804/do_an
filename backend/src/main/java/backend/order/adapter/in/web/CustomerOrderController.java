package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.OrderResponse;
import backend.order.application.port.in.query.ListCustomerOrdersUseCase;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/customer/orders")
public class CustomerOrderController {

    private final ListCustomerOrdersUseCase listCustomerOrdersUseCase;

    public CustomerOrderController(ListCustomerOrdersUseCase listCustomerOrdersUseCase) {
        this.listCustomerOrdersUseCase = listCustomerOrdersUseCase;
    }

    @GetMapping
    public List<OrderResponse> list(
            Authentication authentication,
            @RequestParam(required = false) String status
    ) {
        return listCustomerOrdersUseCase.listForCustomer(authentication.getName(), status).stream()
                .map(OrderWebMapper::toResponse)
                .toList();
    }
}
