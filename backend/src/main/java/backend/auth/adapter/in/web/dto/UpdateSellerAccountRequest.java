package backend.auth.adapter.in.web.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateSellerAccountRequest {
    private Boolean enabled;
    private Long storeId;
}
