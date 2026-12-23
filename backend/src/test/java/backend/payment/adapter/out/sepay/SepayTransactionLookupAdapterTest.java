package backend.payment.adapter.out.sepay;

import backend.payment.application.port.out.model.SepayIncomingPaymentQuery;
import backend.payment.config.SepayProperties;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

import java.time.Instant;
import java.time.LocalDate;

import static org.hamcrest.Matchers.startsWith;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.client.ExpectedCount.once;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.header;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.method;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.queryParam;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withSuccess;

class SepayTransactionLookupAdapterTest {

    @Test
    void findsIncomingPaymentFromSePayV2() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        SepayTransactionLookupAdapter adapter = new SepayTransactionLookupAdapter(properties(), builder.build());

        server.expect(once(), requestTo(startsWith("https://userapi.sepay.vn/v2/transactions?")))
                .andExpect(method(HttpMethod.GET))
                .andExpect(header("Authorization", "Bearer test-token"))
                .andExpect(queryParam("q", "TSABC123"))
                .andExpect(queryParam("amount_in_min", "150000"))
                .andExpect(queryParam("amount_in_max", "150000"))
                .andRespond(withSuccess("""
                        {
                          "status": "success",
                          "data": [
                            {
                              "id": "sepay-1",
                              "transaction_date": "2026-11-23 20:05:30",
                              "account_number": "0123456789",
                              "amount_in": 150000,
                              "amount_out": 0,
                              "transaction_content": "Thanh toan don TSABC123",
                              "code": null,
                              "transfer_type": "in"
                            }
                          ]
                        }
                        """, MediaType.APPLICATION_JSON));

        var result = adapter.findIncomingPayment(query());

        assertTrue(result.isPresent());
        assertEquals("sepay-1", result.get().providerTransactionId());
        assertEquals(150000L, result.get().amountVnd());
        server.verify();
    }

    @Test
    void returnsEmptyWhenApiTokenMissing() {
        SepayProperties properties = properties();
        properties.setApiAccessToken("");
        SepayTransactionLookupAdapter adapter = new SepayTransactionLookupAdapter(properties, RestClient.create());

        assertTrue(adapter.findIncomingPayment(query()).isEmpty());
    }

    @Test
    void rejectsPaymentWhenConfiguredAccountDoesNotMatch() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        SepayTransactionLookupAdapter adapter = new SepayTransactionLookupAdapter(properties(), builder.build());

        server.expect(once(), requestTo(startsWith("https://userapi.sepay.vn/v2/transactions?")))
                .andExpect(method(HttpMethod.GET))
                .andRespond(withSuccess("""
                        {
                          "status": "success",
                          "data": [
                            {
                              "id": "sepay-other",
                              "transaction_date": "2026-11-23 20:05:30",
                              "account_number": "9999999999",
                              "amount_in": 150000,
                              "transaction_content": "Thanh toan don TSABC123",
                              "transfer_type": "in"
                            }
                          ]
                        }
                        """, MediaType.APPLICATION_JSON));
        server.expect(once(), requestTo(startsWith("https://my.sepay.vn/userapi/transactions/list")))
                .andExpect(method(HttpMethod.GET))
                .andRespond(withSuccess("""
                        { "transactions": [] }
                        """, MediaType.APPLICATION_JSON));

        assertTrue(adapter.findIncomingPayment(query()).isEmpty());
        server.verify();
    }

    private static SepayProperties properties() {
        SepayProperties properties = new SepayProperties();
        properties.setApiAccessToken("test-token");
        properties.setAccountNumber("0123456789");
        return properties;
    }

    private static SepayIncomingPaymentQuery query() {
        return new SepayIncomingPaymentQuery(
                "TSABC123",
                150_000L,
                LocalDate.of(2026, 11, 23),
                LocalDate.of(2026, 11, 23),
                Instant.parse("2026-11-23T12:00:00Z")
        );
    }
}
