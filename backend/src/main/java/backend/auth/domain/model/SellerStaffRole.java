package backend.auth.domain.model;

/** Vai trò trong shop — mọi SELLER cùng shop đều đủ quyền thao tác. OWNER chỉ là tài khoản tạo shop. */
public enum SellerStaffRole {
    OWNER,
    STAFF,
    /** Giữ để tương thích dữ liệu seed cũ */
    MANAGER,
    CASHIER,
    WAREHOUSE;

    public boolean isOwner() {
        return this == OWNER;
    }
}
