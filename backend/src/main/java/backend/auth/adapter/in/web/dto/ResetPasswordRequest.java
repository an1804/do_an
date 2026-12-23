package backend.auth.adapter.in.web.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResetPasswordRequest {

    @Email(message = "Email khong hop le")
    @NotBlank(message = "Email khong duoc de trong")
    private String email;

    @NotBlank(message = "Ma xac nhan khong duoc de trong")
    @Pattern(regexp = "^\\d{6}$", message = "Ma xac nhan phai gom 6 so")
    private String code;

    @Size(min = 6, message = "Mat khau phai co it nhat 6 ky tu")
    @NotBlank(message = "Mat khau moi khong duoc de trong")
    private String newPassword;
}
