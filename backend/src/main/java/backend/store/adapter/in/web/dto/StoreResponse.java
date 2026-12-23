package backend.store.adapter.in.web.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class StoreResponse {
    private Long id;
    private String name;
    private String phone;
    private String address;
    private String city;
    private String district;
    private boolean active;
    private String createdAt;
}
