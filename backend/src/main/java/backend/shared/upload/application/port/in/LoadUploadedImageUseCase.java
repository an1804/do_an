package backend.shared.upload.application.port.in;

import backend.shared.upload.application.port.out.ImageStoragePort;

import java.util.Optional;

public interface LoadUploadedImageUseCase {
    Optional<ImageStoragePort.StoredImage> load(String filename);
}
