'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AuthField, MailIcon } from '@/components/auth/AuthField'
import AuthSplitLayout, { AUTH_ACCENT } from '@/components/auth/AuthSplitLayout'
import PasswordField from '@/components/auth/PasswordField'
import { useAuth } from '@/contexts/AuthContext'
import {
  getApiErrorMessage,
  requestPasswordResetOtp,
  resendPasswordResetOtp,
  resetPasswordWithOtp,
} from '@/lib/auth'

const OTP_TTL_MS = 120_000

function formatCountdown(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export default function ForgotPasswordPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading: isSessionLoading } = useAuth()
  const [step, setStep] = useState<'email' | 'reset'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string
    code?: string
    newPassword?: string
    confirmPassword?: string
  }>({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [expiresAt, setExpiresAt] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!isSessionLoading && isAuthenticated) {
      router.replace('/')
    }
  }, [isAuthenticated, isSessionLoading, router])

  useEffect(() => {
    if (step !== 'reset' || expiresAt == null) return
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [step, expiresAt])

  const remainingMs = expiresAt == null ? 0 : expiresAt - now
  const expired = step === 'reset' && expiresAt != null && remainingMs <= 0

  const validateEmailStep = () => {
    const next: typeof fieldErrors = {}
    const value = email.trim()
    if (!value) next.email = 'Vui lòng nhập email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next.email = 'Email không hợp lệ'
    setFieldErrors(next)
    return Object.keys(next).length === 0
  }

  const validateResetStep = () => {
    const next: typeof fieldErrors = {}
    if (!/^\d{6}$/.test(code.trim())) next.code = 'Mã xác nhận phải gồm 6 số'
    if (!newPassword) next.newPassword = 'Vui lòng nhập mật khẩu mới'
    else if (newPassword.length < 6) next.newPassword = 'Mật khẩu phải có ít nhất 6 ký tự'
    if (confirmPassword !== newPassword) next.confirmPassword = 'Mật khẩu xác nhận không khớp'
    setFieldErrors(next)
    return Object.keys(next).length === 0
  }

  const handleRequestOtp = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (!validateEmailStep()) return
    setIsSubmitting(true)
    try {
      await requestPasswordResetOtp(email.trim())
      setStep('reset')
      setExpiresAt(Date.now() + OTP_TTL_MS)
      setSuccess('Đã gửi mã xác nhận tới email.')
    } catch (err) {
      setError(getApiErrorMessage(err, 'Không gửi được mã. Vui lòng thử lại.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResend = async () => {
    setError('')
    setSuccess('')
    setIsSubmitting(true)
    try {
      await resendPasswordResetOtp(email.trim())
      setExpiresAt(Date.now() + OTP_TTL_MS)
      setSuccess('Đã gửi lại mã xác nhận.')
    } catch (err) {
      setError(getApiErrorMessage(err, 'Không gửi lại được mã. Vui lòng thử lại.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (!validateResetStep()) return
    if (expired) {
      setError('Mã xác nhận đã hết hạn. Hãy gửi lại mã.')
      return
    }
    setIsSubmitting(true)
    try {
      await resetPasswordWithOtp(email.trim(), code.trim(), newPassword)
      router.replace('/login?reset=1')
    } catch (err) {
      setError(getApiErrorMessage(err, 'Đặt lại mật khẩu thất bại. Vui lòng thử lại.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthSplitLayout>
      <h1 className="text-center font-header text-[22px] font-semibold text-[#252A31]">Quên mật khẩu</h1>
      <p className="mt-2 text-center text-[13px] text-[#667085]">
        {step === 'email'
          ? 'Nhập email đã đăng ký để nhận mã xác nhận.'
          : `Nhập mã gửi tới ${email} và mật khẩu mới.`}
      </p>

      {error ? <p className="mt-4 rounded-md bg-error-container px-3 py-2 text-sm text-error">{error}</p> : null}
      {success ? (
        <p className="mt-4 rounded-md bg-[#ECFDF3] px-3 py-2 text-sm text-[#027A48]">{success}</p>
      ) : null}

      {step === 'email' ? (
        <form className="mt-6 flex flex-col gap-3.5" onSubmit={handleRequestOtp} noValidate>
          <AuthField
            name="email"
            type="email"
            value={email}
            placeholder="Nhập email"
            autoComplete="email"
            error={fieldErrors.email}
            icon={<MailIcon />}
            onChange={(value) => {
              setEmail(value)
              setFieldErrors((prev) => ({ ...prev, email: undefined }))
            }}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 h-12 cursor-pointer rounded-xl font-header text-[15px] font-semibold tracking-wide text-white disabled:opacity-60"
            style={{ backgroundColor: AUTH_ACCENT }}
          >
            {isSubmitting ? 'Đang gửi...' : 'GỬI MÃ XÁC NHẬN'}
          </button>
        </form>
      ) : (
        <form className="mt-6 flex flex-col gap-3.5" onSubmit={handleReset} noValidate>
          <AuthField
            name="code"
            type="text"
            value={code}
            placeholder="Mã 6 số"
            autoComplete="one-time-code"
            error={fieldErrors.code}
            onChange={(value) => {
              setCode(value.replace(/\D/g, '').slice(0, 6))
              setFieldErrors((prev) => ({ ...prev, code: undefined }))
            }}
          />
          <p className="text-[13px] text-[#667085]">
            {expired ? (
              <span className="text-error">Mã đã hết hạn</span>
            ) : (
              <>Hiệu lực còn {formatCountdown(remainingMs)}</>
            )}
            {' · '}
            <button
              type="button"
              disabled={isSubmitting || (!expired && remainingMs > OTP_TTL_MS - 60_000)}
              onClick={() => void handleResend()}
              className="cursor-pointer font-medium hover:underline disabled:cursor-not-allowed disabled:opacity-50"
              style={{ color: AUTH_ACCENT }}
            >
              Gửi lại mã
            </button>
          </p>
          <PasswordField
            name="newPassword"
            label="Mật khẩu mới"
            value={newPassword}
            placeholder="Ít nhất 6 ký tự"
            autoComplete="new-password"
            error={fieldErrors.newPassword}
            onChange={(value) => {
              setNewPassword(value)
              setFieldErrors((prev) => ({ ...prev, newPassword: undefined }))
            }}
          />
          <PasswordField
            name="confirmPassword"
            label="Xác nhận mật khẩu"
            value={confirmPassword}
            placeholder="Nhập lại mật khẩu mới"
            autoComplete="new-password"
            error={fieldErrors.confirmPassword}
            onChange={(value) => {
              setConfirmPassword(value)
              setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }))
            }}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 h-12 cursor-pointer rounded-xl font-header text-[15px] font-semibold tracking-wide text-white disabled:opacity-60"
            style={{ backgroundColor: AUTH_ACCENT }}
          >
            {isSubmitting ? 'Đang cập nhật...' : 'ĐẶT LẠI MẬT KHẨU'}
          </button>
          <button
            type="button"
            className="cursor-pointer text-[13px] text-[#667085] hover:underline"
            onClick={() => {
              setStep('email')
              setCode('')
              setNewPassword('')
              setConfirmPassword('')
              setExpiresAt(null)
              setError('')
              setSuccess('')
            }}
          >
            Đổi email khác
          </button>
        </form>
      )}

      <p className="mt-5 text-center text-sm text-[#6B7280]">
        Nhớ mật khẩu?{' '}
        <Link href="/login" className="font-medium hover:underline" style={{ color: AUTH_ACCENT }}>
          Đăng nhập
        </Link>
      </p>
    </AuthSplitLayout>
  )
}
