# Register, login, and password reset

## Business goal
Allow a customer to create an account (OTP email), authenticate, and reset a forgotten password.

## Actors
- Customer
- Seller (seeded / admin-created)
- Admin (seeded)

## Main flow — register
1. Customer submits full name, email, phone, password.
2. System rejects duplicate email or phone.
3. System stores a pending OTP challenge and emails a 6-digit code (TTL 2 minutes).
4. Customer verifies OTP → system creates CUSTOMER account + profile, sets JWT cookies.

## Main flow — login
1. User submits email **or** customer phone + password.
2. System authenticates and sets httpOnly JWT cookies; returns role.

## Main flow — forgot password
1. User opens `/forgot-password` and submits registered email.
2. System rejects unknown / disabled accounts.
3. System emails a 6-digit OTP (same TTL / resend rules as register).
4. User submits OTP + new password (≥ 6 chars).
5. System updates password hash and clears the OTP challenge.
6. User signs in on `/login` with the new password (no auto-login).

## Related endpoints
- `POST /api/auth/register`
- `POST /api/auth/register/resend`
- `POST /api/auth/register/verify`
- `POST /api/auth/forgot-password`
- `POST /api/auth/forgot-password/resend`
- `POST /api/auth/forgot-password/reset`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/auth/session`

## Current implementation notes
- Register OTP table: `register_otp`
- Password reset OTP table: `password_reset_otp` (migration `20261124_create_password_reset_otp.sql`; local also via `ddl-auto=update`)
- Sending mail requires `MAIL_USERNAME` / `MAIL_PASSWORD` (and optional `app.mail.from`)

## Known gaps
- No SMS OTP
- Password reset is email-only (not phone)
