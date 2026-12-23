package backend.order.adapter.in.web;

import backend.order.adapter.in.web.dto.CreateOrderRequest;
import backend.order.adapter.in.web.dto.OrderResponse;
import backend.order.application.port.in.CreateOrderUseCase;
import backend.order.application.port.in.query.GetOrderByCodeUseCase;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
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
    public OrderResponse create(@RequestBody @Valid CreateOrderRequest request, Authentication authentication) {
        String email = authentication == null ? null : authentication.getName();
        String role = roleOf(authentication);
        return OrderWebMapper.toResponse(createOrderUseCase.create(OrderWebMapper.toCommand(request, email, role)));
    }

    @GetMapping("/{code}")
    public OrderResponse getByCode(
            @PathVariable String code,
            @RequestParam(required = false) String phone,
            Authentication authentication
    ) {
        String email = authentication == null ? null : authentication.getName();
        String role = roleOf(authentication);
        return OrderWebMapper.toResponse(getOrderByCodeUseCase.getVisibleByCode(code, email, role, phone));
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
