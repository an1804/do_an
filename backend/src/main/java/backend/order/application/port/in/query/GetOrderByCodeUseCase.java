package backend.order.application.port.in.query;

import backend.order.domain.model.ShopOrder;

public interface GetOrderByCodeUseCase {
    ShopOrder getByCode(String code);

    /**
     * Public lookup: admin/seller, matching customer phone, or matching phone proof.
     * Unknown viewers receive not-found so order PII is not enumerable by code alone.
     */
    ShopOrder getVisibleByCode(String code, String viewerEmail, String viewerRole, String phoneProof);
}
