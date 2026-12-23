package backend.inventory.adapter.out.persistence.entity;

import backend.catalog.adapter.out.persistence.entity.ProductEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(
        name = "product_variant",
        uniqueConstraints = @UniqueConstraint(columnNames = {"product_id", "storage", "color"})
)
@Getter
@Setter
@NoArgsConstructor
public class ProductVariantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "product_id", nullable = false)
    private ProductEntity product;

    @Column(nullable = false, length = 64)
    private String storage = "";

    @Column(nullable = false, length = 64)
    private String color = "";

    @Column(name = "color_name", nullable = false, length = 64)
    private String colorName = "";

    @Column(nullable = false)
    private int stock = 0;

    @Column(name = "unit_price", nullable = false)
    private long unitPrice;

    @Column(name = "original_price")
    private Long originalPrice;

    @Column(length = 512)
    private String image;

    @Column(nullable = false, columnDefinition = "boolean not null default true")
    private boolean active = true;
}
