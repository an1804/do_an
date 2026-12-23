package backend.catalog.application.port.in.command;

public record ProductVariantDraft(
        String storage,
        String color,
        String colorName,
        Integer stock,
        Long unitPrice,
        Long originalPrice,
        String image
) {
    public ProductVariantDraft(
            String storage,
            String color,
            String colorName,
            Integer stock,
            Long unitPrice
    ) {
        this(storage, color, colorName, stock, unitPrice, null, null);
    }

    public ProductVariantDraft(
            String storage,
            String color,
            String colorName,
            Integer stock,
            Long unitPrice,
            Long originalPrice
    ) {
        this(storage, color, colorName, stock, unitPrice, originalPrice, null);
    }
}
