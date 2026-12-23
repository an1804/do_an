package backend.payment.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.sepay")
public class SepayProperties {

    /**
     * When false, webhook still accepts demo secret and VietQR uses configured bank account.
     */
    private boolean enabled = true;

    /** Shared secret for IPN header {@code X-Secret-Key}. */
    private String webhookSecret = "change_me_sepay_webhook_secret";

    private String bankCode = "970407";
    private String bankName = "Techcombank";
    private String accountNumber = "190366886688";
    private String accountName = "CONG TY TECHSTORE";

    /** Template for VietQR image URL; placeholders: {bankCode} {accountNumber} {amount} {addInfo} {accountName}. */
    private String vietQrUrlTemplate =
            "https://img.vietqr.io/image/{bankCode}-{accountNumber}-compact2.png?amount={amount}&addInfo={addInfo}&accountName={accountName}";

    /**
     * SePay API Access Token (Bearer). When set, {@code GET /api/orders/{code}/payment}
     * polls SePay Transactions API to confirm payment (band-room style). Webhook remains fallback.
     */
    private String apiAccessToken = "";

    /** Optional SePay bank_account_id (UUID for v2 filter). */
    private String apiBankAccountId = "";

    /**
     * Unpaid QR orders older than this are cancelled and stock restored when polled
     * (band-room style payment session expiry). Default 5 minutes.
     */
    private int paymentExpirationSeconds = 300;

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public String getWebhookSecret() {
        return webhookSecret;
    }

    public void setWebhookSecret(String webhookSecret) {
        this.webhookSecret = webhookSecret;
    }

    public String getBankCode() {
        return bankCode;
    }

    public void setBankCode(String bankCode) {
        this.bankCode = bankCode;
    }

    public String getBankName() {
        return bankName;
    }

    public void setBankName(String bankName) {
        this.bankName = bankName;
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }

    public String getAccountName() {
        return accountName;
    }

    public void setAccountName(String accountName) {
        this.accountName = accountName;
    }

    public String getVietQrUrlTemplate() {
        return vietQrUrlTemplate;
    }

    public void setVietQrUrlTemplate(String vietQrUrlTemplate) {
        this.vietQrUrlTemplate = vietQrUrlTemplate;
    }

    public String getApiAccessToken() {
        return apiAccessToken;
    }

    public void setApiAccessToken(String apiAccessToken) {
        this.apiAccessToken = apiAccessToken;
    }

    public String getApiBankAccountId() {
        return apiBankAccountId;
    }

    public void setApiBankAccountId(String apiBankAccountId) {
        this.apiBankAccountId = apiBankAccountId;
    }

    public int getPaymentExpirationSeconds() {
        return paymentExpirationSeconds;
    }

    public void setPaymentExpirationSeconds(int paymentExpirationSeconds) {
        this.paymentExpirationSeconds = paymentExpirationSeconds;
    }
}
