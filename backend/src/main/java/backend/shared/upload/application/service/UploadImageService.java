package backend.shared.upload.application.service;

import backend.shared.exception.CatalogException;
import backend.shared.upload.application.port.in.UploadImageUseCase;
import backend.shared.upload.application.port.out.ImageStoragePort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Service
public class UploadImageService implements UploadImageUseCase {

    private static final long MAX_BYTES = 5L * 1024 * 1024;
    private static final Set<String> ALLOWED_TYPES = Set.of("image/jpeg", "image/png", "image/webp");

    private final ImageStoragePort imageStoragePort;

    public UploadImageService(ImageStoragePort imageStoragePort) {
        this.imageStoragePort = imageStoragePort;
    }

    @Override
    public UploadedImage upload(byte[] content, String originalFilename, String contentType) {
        if (content == null || content.length == 0) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Chon file anh de tai len");
        }
        if (content.length > MAX_BYTES) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Anh toi da 5MB");
        }
        String type = normalizeType(contentType, originalFilename);
        if (!ALLOWED_TYPES.contains(type)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Chi nhan anh JPG, PNG hoac WEBP");
        }
        String filename = UUID.randomUUID().toString().replace("-", "") + extensionFor(type);
        imageStoragePort.save(content, filename, type);
        return new UploadedImage("/uploads/" + filename, filename);
    }

    private static String normalizeType(String contentType, String originalFilename) {
        String type = contentType == null ? "" : contentType.trim().toLowerCase(Locale.ROOT);
        if ("image/jpg".equals(type)) {
            return "image/jpeg";
        }
        if (ALLOWED_TYPES.contains(type)) {
            return type;
        }
        String name = originalFilename == null ? "" : originalFilename.trim().toLowerCase(Locale.ROOT);
        if (name.endsWith(".jpg") || name.endsWith(".jpeg")) {
            return "image/jpeg";
        }
        if (name.endsWith(".png")) {
            return "image/png";
        }
        if (name.endsWith(".webp")) {
            return "image/webp";
        }
        return type;
    }

    private static String extensionFor(String type) {
        return switch (type) {
            case "image/png" -> ".png";
            case "image/webp" -> ".webp";
            default -> ".jpg";
        };
    }
}
