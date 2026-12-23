package backend.giftvoucher.application.service;

import backend.auth.application.port.out.AuthAccountPort;
import backend.catalog.application.port.out.CatalogPort;
import backend.giftvoucher.application.port.in.CreateGiftCampaignUseCase;
import backend.giftvoucher.application.port.in.DeleteGiftCampaignUseCase;
import backend.giftvoucher.application.port.in.IssueGiftVouchersForOrderUseCase;
import backend.giftvoucher.application.port.in.ListActiveGiftCampaignsUseCase;
import backend.giftvoucher.application.port.in.ListCustomerGiftVouchersUseCase;
import backend.giftvoucher.application.port.in.ListGiftCampaignsUseCase;
import backend.giftvoucher.application.port.in.ResolveGiftVoucherDiscountUseCase;
import backend.giftvoucher.application.port.in.UpdateGiftCampaignUseCase;
import backend.giftvoucher.application.port.in.command.UpsertGiftCampaignCommand;
import backend.giftvoucher.application.port.out.GiftVoucherPort;
import backend.catalog.domain.model.Product;
import backend.giftvoucher.domain.model.CustomerGiftVoucher;
import backend.giftvoucher.domain.model.GiftVoucherCampaign;
import backend.giftvoucher.domain.service.GiftVoucherPolicy;
import backend.giftvoucher.domain.service.ProductBrandResolver;
import backend.order.domain.model.OrderLine;
import backend.order.domain.model.ShopOrder;
import backend.shared.exception.CatalogException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Objects;

@Service
@Transactional(readOnly = true)
public class GiftVoucherUseCaseService implements
        ListGiftCampaignsUseCase,
        ListActiveGiftCampaignsUseCase,
        CreateGiftCampaignUseCase,
        UpdateGiftCampaignUseCase,
        DeleteGiftCampaignUseCase,
        IssueGiftVouchersForOrderUseCase,
        ResolveGiftVoucherDiscountUseCase,
        ListCustomerGiftVouchersUseCase {

    private final GiftVoucherPort giftVoucherPort;
    private final CatalogPort catalogPort;
    private final AuthAccountPort authAccountPort;

    public GiftVoucherUseCaseService(
            GiftVoucherPort giftVoucherPort,
            CatalogPort catalogPort,
            AuthAccountPort authAccountPort
    ) {
        this.giftVoucherPort = giftVoucherPort;
        this.catalogPort = catalogPort;
        this.authAccountPort = authAccountPort;
    }

    @Override
    public List<GiftVoucherCampaign> listAll() {
        return giftVoucherPort.findAllCampaigns();
    }

    @Override
    public List<GiftVoucherCampaign> listActive() {
        return giftVoucherPort.findActiveCampaigns();
    }

    @Override
    @Transactional
    public GiftVoucherCampaign create(UpsertGiftCampaignCommand command) {
        return giftVoucherPort.saveCampaign(toCampaign(null, command));
    }

    @Override
    @Transactional
    public GiftVoucherCampaign update(Long id, UpsertGiftCampaignCommand command) {
        giftVoucherPort.findCampaignById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay chuong trinh phieu"));
        GiftVoucherCampaign draft = toCampaign(id, command);
        return giftVoucherPort.saveCampaign(draft);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        giftVoucherPort.findCampaignById(id)
                .orElseThrow(() -> new CatalogException(HttpStatus.NOT_FOUND, "Khong tim thay chuong trinh phieu"));
        giftVoucherPort.deleteCampaign(id);
    }

    @Override
    @Transactional
    public List<String> issueIfEligible(ShopOrder order) {
        if (order == null || order.items() == null || order.items().isEmpty()) {
            return List.of();
        }
        String phone = digits(order.customerPhone());
        if (phone.length() != 10 || !phone.startsWith("0")) {
            return List.of();
        }
        Instant now = Instant.now();
        List<String> issued = new ArrayList<>();
        for (GiftVoucherCampaign campaign : giftVoucherPort.findActiveCampaigns()) {
            if (!orderMatchesCampaign(order.items(), campaign)) {
                continue;
            }
            if (giftVoucherPort.existsIssued(campaign.id(), order.code())) {
                continue;
            }
            String code = nextUniqueCode(campaign.triggerCategorySlug());
            CustomerGiftVoucher voucher = new CustomerGiftVoucher(
                    null,
                    code,
                    campaign.id(),
                    phone,
                    campaign.rewardAmountVnd(),
                    campaign.redeemCategorySlug(),
                    order.code(),
                    now,
                    GiftVoucherPolicy.expiresAt(campaign, now),
                    false,
                    null
            );
            giftVoucherPort.saveIssued(voucher);
            issued.add(code);
        }
        return issued;
    }

    @Override
    public String peekRedeemCategory(String code) {
        if (code == null || code.isBlank()) {
            return "";
        }
        return giftVoucherPort.findByCode(code.trim().toUpperCase(Locale.ROOT))
                .map(CustomerGiftVoucher::redeemCategorySlug)
                .orElse("");
    }

    @Override
    @Transactional
    public void releaseConsumed(String code, String orderCode) {
        if (code == null || code.isBlank() || orderCode == null || orderCode.isBlank()) {
            return;
        }
        giftVoucherPort.releaseUsed(code.trim().toUpperCase(Locale.ROOT), orderCode.trim().toUpperCase(Locale.ROOT));
    }

    @Override
    @Transactional
    public long resolveAndConsume(String code, String customerPhone, long eligibleCategorySubtotal, String orderCode) {
        if (code == null || code.isBlank()) {
            return 0L;
        }
        String normalized = code.trim().toUpperCase(Locale.ROOT);
        CustomerGiftVoucher voucher = giftVoucherPort.findByCode(normalized)
                .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "Ma phieu mua hang khong hop le"));
        if (!GiftVoucherPolicy.isUsable(voucher, Instant.now())) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Phieu mua hang khong con hieu luc");
        }
        String phone = digits(customerPhone);
        if (!Objects.equals(phone, digits(voucher.customerPhone()))) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Phieu mua hang khong thuoc so dien thoai nay");
        }
        long discount = GiftVoucherPolicy.calculateDiscount(voucher.rewardAmountVnd(), eligibleCategorySubtotal);
        if (discount < 1) {
            throw new CatalogException(
                    HttpStatus.BAD_REQUEST,
                    "Phieu chi ap dung cho danh muc " + voucher.redeemCategorySlug()
            );
        }
        if (!giftVoucherPort.tryMarkUsed(normalized, orderCode)) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Phieu mua hang da duoc su dung");
        }
        return discount;
    }

    @Override
    public List<CustomerGiftVoucher> listForEmail(String email) {
        String phone = authAccountPort.findCustomerPhoneByEmail(email == null ? "" : email.trim().toLowerCase(Locale.ROOT))
                .orElse(null);
        if (phone == null || phone.isBlank()) {
            return List.of();
        }
        return giftVoucherPort.findAllByPhone(digits(phone));
    }

    @Override
    public List<CustomerGiftVoucher> listUsableByPhone(String phone) {
        return giftVoucherPort.findUsableByPhone(digits(phone)).stream()
                .filter(v -> GiftVoucherPolicy.isUsable(v, Instant.now()))
                .toList();
    }

    private boolean orderMatchesCampaign(List<OrderLine> lines, GiftVoucherCampaign campaign) {
        String trigger = campaign.triggerCategorySlug() == null
                ? ""
                : campaign.triggerCategorySlug().trim().toLowerCase(Locale.ROOT);
        if (trigger.isBlank()) {
            return false;
        }
        for (OrderLine line : lines) {
            if (line.productId() == null) {
                continue;
            }
            Product product = catalogPort.loadProductById(line.productId()).orElse(null);
            if (product == null) {
                continue;
            }
            String cat = product.category() == null ? "" : product.category().trim().toLowerCase(Locale.ROOT);
            if (!trigger.equals(cat)) {
                continue;
            }
            String brand = ProductBrandResolver.resolve(product.category(), product.name(), product.specs());
            if (GiftVoucherPolicy.matchesTriggerBrand(campaign, brand)) {
                return true;
            }
        }
        return false;
    }

    private String nextUniqueCode(String trigger) {
        for (int i = 0; i < 12; i++) {
            String code = GiftVoucherPolicy.generateCode(trigger);
            if (giftVoucherPort.findByCode(code).isEmpty()) {
                return code;
            }
        }
        throw new CatalogException(HttpStatus.INTERNAL_SERVER_ERROR, "Khong the tao ma phieu mua hang");
    }

    private GiftVoucherCampaign toCampaign(Long id, UpsertGiftCampaignCommand command) {
        String name = required(command.name(), "Ten chuong trinh khong duoc de trong").trim();
        String trigger = required(command.triggerCategorySlug(), "Danh muc kich hoat khong hop le")
                .trim().toLowerCase(Locale.ROOT);
        String redeem = required(command.redeemCategorySlug(), "Danh muc ap dung khong hop le")
                .trim().toLowerCase(Locale.ROOT);
        catalogPort.loadCategoryBySlug(trigger)
                .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc kich hoat khong ton tai"));
        catalogPort.loadCategoryBySlug(redeem)
                .orElseThrow(() -> new CatalogException(HttpStatus.BAD_REQUEST, "Danh muc ap dung khong ton tai"));
        if (command.rewardAmountVnd() < 1_000L) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "Gia tri phieu phai >= 1000d");
        }
        if (command.validDays() < 1) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, "So ngay hieu luc phai >= 1");
        }
        return new GiftVoucherCampaign(
                id,
                name,
                command.description() == null ? "" : command.description().trim(),
                trigger,
                redeem,
                GiftVoucherPolicy.normalizeBrandSlugs(command.triggerBrandSlugs()),
                command.rewardAmountVnd(),
                command.validDays(),
                command.active(),
                Instant.now()
        );
    }

    private static String digits(String raw) {
        return raw == null ? "" : raw.replaceAll("\\D", "");
    }

    private static String required(String value, String message) {
        if (value == null || value.isBlank()) {
            throw new CatalogException(HttpStatus.BAD_REQUEST, message);
        }
        return value;
    }
}
