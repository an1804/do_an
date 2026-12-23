package backend.loyalty.adapter.in.web;

import backend.loyalty.adapter.in.web.dto.CustomerLoyaltyResponse;
import backend.loyalty.adapter.in.web.dto.LoyaltySettingsResponse;
import backend.loyalty.adapter.in.web.dto.UpdateLoyaltySettingsRequest;
import backend.loyalty.application.port.in.GetCustomerLoyaltyUseCase;
import backend.loyalty.application.port.in.command.UpdateLoyaltySettingsCommand;
import backend.loyalty.domain.model.LoyaltySettings;

import java.util.Locale;

final class LoyaltyWebMapper {

    private LoyaltyWebMapper() {
    }

    static LoyaltySettingsResponse toSettingsResponse(LoyaltySettings settings) {
        return LoyaltySettingsResponse.builder()
                .earnSpendVnd(settings.earnSpendVnd())
                .earnPoints(settings.earnPoints())
                .redeemVndPerPoint(settings.redeemVndPerPoint())
                .updatedAt(settings.updatedAt() == null ? null : settings.updatedAt().toString())
                .formulaLabel(formulaLabel(settings))
                .build();
    }

    static CustomerLoyaltyResponse toCustomerResponse(GetCustomerLoyaltyUseCase.CustomerLoyaltyView view) {
        LoyaltySettings settings = view.settings();
        return CustomerLoyaltyResponse.builder()
                .points(view.points())
                .redeemableVnd(view.redeemableVnd())
                .earnSpendVnd(settings.earnSpendVnd())
                .earnPoints(settings.earnPoints())
                .redeemVndPerPoint(settings.redeemVndPerPoint())
                .formulaLabel(formulaLabel(settings))
                .membershipTierCode(view.membershipTierCode())
                .membershipTierLabel(view.membershipTierLabel())
                .membershipBadge(view.membershipBadge())
                .vip(view.vip())
                .earnMultiplier(view.earnMultiplier())
                .lifetimeSpent(view.lifetimeSpent())
                .build();
    }

    static UpdateLoyaltySettingsCommand toCommand(UpdateLoyaltySettingsRequest request) {
        return new UpdateLoyaltySettingsCommand(
                request.getEarnSpendVnd() == null ? 0L : request.getEarnSpendVnd(),
                request.getEarnPoints() == null ? 0 : request.getEarnPoints(),
                request.getRedeemVndPerPoint() == null ? 0L : request.getRedeemVndPerPoint()
        );
    }

    private static String formulaLabel(LoyaltySettings settings) {
        return String.format(
                Locale.ROOT,
                "Cứ %sđ được +%d điểm · 1 điểm = %sđ khi đổi",
                formatVnd(settings.earnSpendVnd()),
                settings.earnPoints(),
                formatVnd(settings.redeemVndPerPoint())
        );
    }

    private static String formatVnd(long amount) {
        return String.format(Locale.GERMAN, "%,d", amount).replace(',', '.');
    }
}
