package backend.shared.upload.adapter.in.web;

import backend.shared.upload.application.port.in.LoadUploadedImageUseCase;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.concurrent.TimeUnit;

@RestController
public class PublicUploadController {

    private final LoadUploadedImageUseCase loadUploadedImageUseCase;

    public PublicUploadController(LoadUploadedImageUseCase loadUploadedImageUseCase) {
        this.loadUploadedImageUseCase = loadUploadedImageUseCase;
    }

    @GetMapping("/uploads/{filename}")
    public ResponseEntity<byte[]> get(@PathVariable String filename) {
        return loadUploadedImageUseCase.load(filename)
                .map(stored -> ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(stored.contentType()))
                        .cacheControl(CacheControl.maxAge(7, TimeUnit.DAYS).cachePublic())
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + stored.filename() + "\"")
                        .body(stored.content()))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
