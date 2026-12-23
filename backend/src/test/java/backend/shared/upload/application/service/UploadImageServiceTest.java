package backend.shared.upload.application.service;

import backend.shared.exception.CatalogException;
import backend.shared.upload.application.port.out.ImageStoragePort;
import org.junit.jupiter.api.Test;

import java.util.Optional;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class UploadImageServiceTest {

    @Test
    void uploadStoresJpegAndReturnsPublicUrl() {
        FakeStorage storage = new FakeStorage();
        UploadImageService service = new UploadImageService(storage);

        var uploaded = service.upload(new byte[] {1, 2, 3}, "iphone.jpg", "image/jpeg");

        assertTrue(uploaded.url().startsWith("/uploads/"));
        assertTrue(uploaded.filename().endsWith(".jpg"));
        assertEquals(uploaded.filename(), storage.lastFilename.get());
    }

    @Test
    void uploadRejectsUnsupportedType() {
        UploadImageService service = new UploadImageService(new FakeStorage());

        CatalogException ex = assertThrows(
                CatalogException.class,
                () -> service.upload(new byte[] {1}, "note.txt", "text/plain")
        );
        assertEquals("Chi nhan anh JPG, PNG hoac WEBP", ex.getMessage());
    }

    private static final class FakeStorage implements ImageStoragePort {
        private final AtomicReference<String> lastFilename = new AtomicReference<>();

        @Override
        public StoredImage save(byte[] content, String filename, String contentType) {
            lastFilename.set(filename);
            return new StoredImage(filename, contentType, content);
        }

        @Override
        public Optional<StoredImage> load(String filename) {
            return Optional.empty();
        }
    }
}
