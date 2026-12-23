package backend.payment.domain.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class SepayTransferContentTest {

    @Test
    void buildsTransferContentAsOrderCodeOnly() {
        assertEquals("TS123456", SepayTransferContent.forOrder("ts123456"));
    }

    @Test
    void extractsOrderCodeFromDescription() {
        assertEquals("TS987654321", SepayTransferContent.extractOrderCode("CK SePay Thanh toan don TS987654321 OK"));
        assertEquals("TS111222", SepayTransferContent.extractOrderCode("TS111222"));
        assertEquals("TSABC123", SepayTransferContent.extractOrderCode("chuyen khoan TSABC123"));
        assertNull(SepayTransferContent.extractOrderCode("khong co ma"));
        assertNull(SepayTransferContent.extractOrderCode(null));
    }
}
