package backend.auth.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class SellerStaffResponse {
    private Long accountId;
    private String email;
    private String fullName;
    private String staffRole;
    private String shopName;
    private Boolean enabled;
    private Long storeId;
    private String storeName;
    private String employeeCode;
}
