package backend.loyalty.application.port.in.command;

public record UpdateLoyaltySettingsCommand(
        long earnSpendVnd,
        int earnPoints,
        long redeemVndPerPoint
) {
}
