package backend.catalog.adapter.in.web.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpsertCategoryRequest {

    @NotBlank
    private String slug;

    @NotBlank
    private String label;
}
