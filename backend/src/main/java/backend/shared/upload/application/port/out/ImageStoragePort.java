package backend.shared.upload.application.port.out;

import java.util.Optional;

public interface ImageStoragePort {
    StoredImage save(byte[] content, String filename, String contentType);

    Optional<StoredImage> load(String filename);

    record StoredImage(String filename, String contentType, byte[] content) {
    }
}
