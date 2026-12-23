package backend.shared.upload.application.port.in;

public interface UploadImageUseCase {
    UploadedImage upload(byte[] content, String originalFilename, String contentType);

    record UploadedImage(String url, String filename) {
    }
}
