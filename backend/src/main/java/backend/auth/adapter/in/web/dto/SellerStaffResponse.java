package backend.auth.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class SellerStaffResponse {
    private String email;
    private String fullName;
    private String staffRole;
    private String shopName;
}
