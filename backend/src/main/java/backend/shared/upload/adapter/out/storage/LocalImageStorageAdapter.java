package backend.shared.upload.adapter.out.storage;

import backend.shared.exception.CatalogException;
import backend.shared.upload.application.port.out.ImageStoragePort;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Optional;
import java.util.regex.Pattern;

@Component
public class LocalImageStorageAdapter implements ImageStoragePort {

    private static final Pattern SAFE_FILENAME = Pattern.compile("^[a-zA-Z0-9._-]+$");

    private final Path uploadDir;

    public LocalImageStorageAdapter(@Value("${app.upload.dir:uploads}") String uploadDir) {
        this.uploadDir = Path.of(uploadDir).toAbsolutePath().normalize();
    }

    @Override
    public StoredImage save(byte[] content, String filename, String contentType) {
        Path target = resolveSafe(filename);
        try {
            Files.createDirectories(uploadDir);
            Files.write(target, content);
            return new StoredImage(filename, contentType, content);
        } catch (IOException ex) {
            throw new CatalogException(HttpStatus.INTERNAL_SERVER_ERROR, "Khong the luu anh");
        }
    }

    @Override
    public Optional<StoredImage> load(String filename) {
        if (filename == null || !SAFE_FILENAME.matcher(filename).matches()) {
            return Optional.empty();
        }
        Path target = resolveSafe(filename);
        if (!Files.isRegularFile(target)) {
            return Optional.empty();
        }
        try {
            String contentType = Files.probeContentType(target);
            if (contentType == null || contentType.isBlank()) {
                contentType = fallbackType(filename);
            }
            return Optional.of(new StoredImage(filename, contentType, Files.readAllBytes(target)));
        } catch (IOException ex) {
            return Optional.empty();
        }
    }

    private Path resolveSafe(String filename) {
        if (filename == null || !SAFE_FILENAME.matcher(filename).matches()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ten file khong hop le");
        }
        Path target = uploadDir.resolve(filename).normalize();
        if (!target.startsWith(uploadDir)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ten file khong hop le");
        }
        return target;
    }

    private static String fallbackType(String filename) {
        String name = filename.toLowerCase(Locale.ROOT);
        if (name.endsWith(".png")) {
            return "image/png";
        }
        if (name.endsWith(".webp")) {
            return "image/webp";
        }
        return "image/jpeg";
    }
}
