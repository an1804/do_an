package backend.shared.upload.adapter.in.web;

import backend.shared.exception.CatalogException;
import backend.shared.upload.application.port.in.UploadImageUseCase;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/uploads")
public class AdminUploadController {

    private final UploadImageUseCase uploadImageUseCase;

    public AdminUploadController(UploadImageUseCase uploadImageUseCase) {
        this.uploadImageUseCase = uploadImageUseCase;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Chon file anh de tai len");
        }
        try {
            UploadImageUseCase.UploadedImage uploaded = uploadImageUseCase.upload(
                    file.getBytes(),
                    file.getOriginalFilename(),
                    file.getContentType()
            );
            return Map.of("url", uploaded.url(), "filename", uploaded.filename());
        } catch (IOException ex) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Khong doc duoc file anh");
        }
    }
}
