package backend.review.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.auth.domain.model.Account;
import backend.auth.domain.model.Role;
import backend.auth.domain.model.SellerMembership;
import backend.catalog.application.port.out.CatalogPort;
import backend.catalog.domain.model.Product;
import backend.order.application.port.out.OrderPort;
import backend.order.domain.model.OrderLine;
import backend.order.domain.model.OrderStatus;
import backend.order.domain.model.ShopOrder;
import backend.review.application.port.in.CreateProductReviewUseCase;
import backend.review.application.port.in.ReplyProductReviewUseCase;
import backend.review.application.port.in.UpdateReviewVisibilityUseCase;
import backend.review.application.port.in.command.CreateProductReviewCommand;
import backend.review.application.port.in.query.ListAdminReviewsUseCase;
import backend.review.application.port.in.query.ListCustomerReviewablesUseCase;
import backend.review.application.port.in.query.ListProductReviewsUseCase;
import backend.review.application.port.in.query.ListSellerReviewsUseCase;
import backend.review.application.port.out.ReviewPort;
import backend.review.domain.model.ManagedProductReview;
import backend.review.domain.model.ProductRatingSummary;
import backend.review.domain.model.ProductReview;
import backend.review.domain.model.ReviewablePurchase;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class ReviewUseCaseService implements
        CreateProductReviewUseCase,
        ListProductReviewsUseCase,
        ListAdminReviewsUseCase,
        ListSellerReviewsUseCase,
        ListCustomerReviewablesUseCase,
        UpdateReviewVisibilityUseCase,
        ReplyProductReviewUseCase {

    private static final long REVIEW_WINDOW_DAYS = 7L;

    private final ReviewPort reviewPort;
    private final CatalogPort catalogPort;
    private final AuthAccountPort authAccountPort;
    private final OrderPort orderPort;

    public ReviewUseCaseService(
            ReviewPort reviewPort,
            CatalogPort catalogPort,
            AuthAccountPort authAccountPort,
            OrderPort orderPort
    ) {
        this.reviewPort = reviewPort;
        this.catalogPort = catalogPort;
        this.authAccountPort = authAccountPort;
        this.orderPort = orderPort;
    }

    @Override
    @Transactional(readOnly = true)
    public ProductReviewsView listByProductSlug(String slug, int limit) {
        Product product = requirePublicProduct(slug);
        int safeLimit = Math.min(Math.max(limit, 1), 50);
        ProductRatingSummary summary = reviewPort.summaryForProduct(product.id());
        List<ProductReview> reviews = reviewPort.listVisibleByProductId(product.id(), safeLimit);
        return new ProductReviewsView(summary, reviews);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ManagedProductReview> listAll(String query, Boolean hidden) {
        return reviewPort.listManagedAll(query, hidden);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ManagedProductReview> listForSeller(String sellerEmail, String query) {
        Long sellerId = requireSellerId(sellerEmail);
        return reviewPort.listManagedBySeller(sellerId, query);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReviewablePurchase> listPending(String customerEmail) {
        Account account = requireCustomer(customerEmail);
        Instant now = Instant.now();
        Map<Long, ReviewablePurchase> byProduct = new LinkedHashMap<>();
        for (ShopOrder order : completedOrdersNewestFirst(account)) {
            Instant completed = completionTime(order);
            if (completed == null) {
                continue;
            }
            Instant deadline = completed.plus(REVIEW_WINDOW_DAYS, ChronoUnit.DAYS);
            if (now.isAfter(deadline)) {
                continue;
            }
            if (order.items() == null) {
                continue;
            }
            for (OrderLine item : order.items()) {
                if (item.productId() == null || byProduct.containsKey(item.productId())) {
                    continue;
                }
                boolean reviewed = reviewPort.existsByProductAndAccount(item.productId(), account.id());
                if (reviewed) {
                    continue;
                }
                long daysLeft = Math.max(0, Duration.between(now, deadline).toDays());
                byProduct.put(item.productId(), new ReviewablePurchase(
                        item.productId(),
                        item.productSlug(),
                        item.productName(),
                        item.productImage(),
                        order.code(),
                        completed,
                        deadline,
                        daysLeft,
                        false
                ));
            }
        }
        return new ArrayList<>(byProduct.values());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ManagedProductReview> listMine(String customerEmail) {
        Account account = requireCustomer(customerEmail);
        return reviewPort.listByAccountId(account.id()).stream()
                .map(review -> {
                    Product product = catalogPort.loadProductById(review.productId()).orElse(null);
                    return new ManagedProductReview(
                            review.id(),
                            review.productId(),
                            product == null ? ("#" + review.productId()) : product.name(),
                            product == null ? "" : product.slug(),
                            review.authorName(),
                            review.rating(),
                            review.comment(),
                            review.hidden(),
                            review.reply(),
                            review.replyAuthorName(),
                            review.repliedAt(),
                            review.createdAt()
                    );
                })
                .toList();
    }

    @Override
    @Transactional(readOnly = false)
    public ProductReview create(CreateProductReviewCommand command) {
        if (command == null || command.productId() == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "San pham khong hop le");
        }
        int rating = command.rating();
        if (rating < 1 || rating > 5) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So sao phai tu 1 den 5");
        }
        String comment = required(command.comment(), "Noi dung danh gia khong duoc de trong");
        if (comment.length() > 2000) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Noi dung danh gia toi da 2000 ky tu");
        }

        Account account = requireCustomer(command.customerEmail());
        Product product = catalogPort.loadProductById(command.productId())
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));

        if (reviewPort.existsByProductAndAccount(product.id(), account.id())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Ban da danh gia san pham nay");
        }
        requireReviewableWithinWindow(account, product.id());

        String authorName = account.fullName() == null || account.fullName().isBlank()
                ? "Khách hàng"
                : account.fullName().trim();

        return reviewPort.saveNew(new ProductReview(
                null,
                product.id(),
                account.id(),
                authorName,
                rating,
                comment,
                false,
                null,
                null,
                null,
                Instant.now()
        ));
    }

    @Override
    @Transactional(readOnly = false)
    public ProductReview setHidden(Long reviewId, boolean hidden) {
        if (reviewId == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Danh gia khong hop le");
        }
        return reviewPort.updateVisibility(reviewId, hidden);
    }

    @Override
    @Transactional(readOnly = false)
    public ProductReview replyAsAdmin(String adminEmail, Long reviewId, String reply) {
        Account admin = requireRole(adminEmail, Role.ADMIN);
        return saveReply(reviewId, reply, displayName(admin, "Admin"));
    }

    @Override
    @Transactional(readOnly = false)
    public ProductReview replyAsSeller(String sellerEmail, Long reviewId, String reply) {
        Account seller = requireAccount(sellerEmail);
        Long sellerId = requireSellerId(sellerEmail);
        ProductReview existing = reviewPort.findById(reviewId)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay danh gia"));
        Product product = catalogPort.loadProductById(existing.productId())
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
        if (!sellerId.equals(product.sellerId())) {
            throw new CatalogException(HttpStatus.FORBIDDEN, "Khong co quyen phan hoi danh gia nay");
        }
        return saveReply(reviewId, reply, displayName(seller, "Shop"));
    }

    private ProductReview saveReply(Long reviewId, String reply, String authorName) {
        if (reviewId == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Danh gia khong hop le");
        }
        String trimmed = reply == null ? "" : reply.trim();
        if (trimmed.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Noi dung phan hoi khong duoc de trong");
        }
        if (trimmed.length() > 2000) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Phan hoi toi da 2000 ky tu");
        }
        String safeAuthor = authorName == null || authorName.isBlank() ? "Shop" : authorName.trim();
        if (safeAuthor.length() > 120) {
            safeAuthor = safeAuthor.substring(0, 120);
        }
        return reviewPort.updateReply(reviewId, trimmed, safeAuthor);
    }

    private Product requirePublicProduct(String slug) {
        String normalized = required(slug, "Slug khong duoc de trong");
        return catalogPort.loadPublicProductBySlug(normalized)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay san pham"));
    }

    private Account requireCustomer(String email) {
        Account account = requireAccount(email);
        if (account.role() != Role.CUSTOMER) {
            throw new CatalogException(HttpStatus.FORBIDDEN, "Chi khach hang moi duoc danh gia");
        }
        if (!account.enabled()) {
            throw new CatalogException(HttpStatus.FORBIDDEN, "Tai khoan dang bi khoa");
        }
        return account;
    }

    private Account requireRole(String email, Role role) {
        Account account = requireAccount(email);
        if (account.role() != role) {
            throw new CatalogException(HttpStatus.FORBIDDEN, "Khong co quyen thuc hien");
        }
        return account;
    }

    private Account requireAccount(String email) {
        String normalized = required(email, "Phien dang nhap khong hop le").toLowerCase(Locale.ROOT);
        return authAccountPort.loadByEmail(normalized)
                .orElseThrow(() -> new CatalogException(HttpStatus.UNAUTHORIZED, "Phien dang nhap khong hop le"));
    }

    private Long requireSellerId(String email) {
        String normalized = required(email, "Phien dang nhap khong hop le").toLowerCase(Locale.ROOT);
        return authAccountPort.findSellerMembershipByEmail(normalized)
                .map(SellerMembership::sellerId)
                .or(() -> catalogPort.findSellerIdByEmail(normalized))
                .orElseThrow(() -> new CatalogException(HttpStatus.FORBIDDEN, "Tai khoan khong phai seller"));
    }

    private void requireReviewableWithinWindow(Account account, Long productId) {
        Instant now = Instant.now();
        boolean purchased = false;
        Instant latestEligible = null;
        for (ShopOrder order : completedOrdersNewestFirst(account)) {
            if (order.items() == null) {
                continue;
            }
            boolean hasProduct = order.items().stream().anyMatch(item -> productId.equals(item.productId()));
            if (!hasProduct) {
                continue;
            }
            purchased = true;
            Instant completed = completionTime(order);
            if (completed == null) {
                continue;
            }
            Instant deadline = completed.plus(REVIEW_WINDOW_DAYS, ChronoUnit.DAYS);
            if (!now.isAfter(deadline) && (latestEligible == null || completed.isAfter(latestEligible))) {
                latestEligible = completed;
            }
        }
        if (!purchased) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Chi danh gia san pham da mua (don COMPLETED)");
        }
        if (latestEligible == null) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Het han danh gia (chi trong 7 ngay sau khi nhan hang)");
        }
    }

    private List<ShopOrder> completedOrdersNewestFirst(Account account) {
        String phone = authAccountPort.findCustomerPhoneByEmail(account.email()).orElse("");
        String digits = phone.replaceAll("\\D", "");
        if (digits.isBlank()) {
            return List.of();
        }
        return orderPort.findByCustomerPhone(digits, List.of(OrderStatus.COMPLETED)).stream()
                .sorted(Comparator.comparing(
                        (ShopOrder o) -> completionTime(o) == null ? Instant.EPOCH : completionTime(o)
                ).reversed())
                .toList();
    }

    private static Instant completionTime(ShopOrder order) {
        if (order == null) {
            return null;
        }
        if (order.completedAt() != null) {
            return order.completedAt();
        }
        return order.createdAt();
    }

    private static String displayName(Account account, String fallback) {
        if (account.fullName() == null || account.fullName().isBlank()) {
            return fallback;
        }
        return account.fullName().trim();
    }

    private static String required(String value, String message) {
        if (value == null || value.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, message);
        }
        return value.trim();
    }
}
