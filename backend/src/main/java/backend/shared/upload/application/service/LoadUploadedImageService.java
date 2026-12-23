package backend.shared.upload.application.service;

import backend.shared.upload.application.port.in.LoadUploadedImageUseCase;
import backend.shared.upload.application.port.out.ImageStoragePort;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class LoadUploadedImageService implements LoadUploadedImageUseCase {

    private final ImageStoragePort imageStoragePort;

    public LoadUploadedImageService(ImageStoragePort imageStoragePort) {
        this.imageStoragePort = imageStoragePort;
    }

    @Override
    public Optional<ImageStoragePort.StoredImage> load(String filename) {
        return imageStoragePort.load(filename);
    }
}
