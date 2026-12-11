import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react'
import useAuthStore from '../store/authStore'
import AuthLayout from '../components/layout/AuthLayout'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isLoading, error, clearError } = useAuthStore()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [localError, setLocalError] = useState('')

  const handleChange = (e) => {
    clearError()
    setLocalError('')
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return setLocalError('Enter your email and password.')
    const result = await login(form.email, form.password)
    if (result.success) navigate(location.state?.from || '/dashboard', { replace: true })
  }

  const displayError = localError || error

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to pick up where you left off.">
      {displayError && <p className="resume-error mb-5" role="alert">{displayError}</p>}
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <div className="relative">
            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
              className="input pl-10" placeholder="you@example.com" autoComplete="email" />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="password">Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input id="password" name="password" type={showPass ? 'text' : 'password'} value={form.password}
              onChange={handleChange} className="input pl-10 pr-10" placeholder="••••••••" autoComplete="current-password" />
            <button type="button" onClick={() => setShowPass((s) => !s)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center" style={{ color: 'var(--text-muted)' }}>
              {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-2 sm:py-3 sm:text-base">
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Signing in...
            </span>
          ) : (
            <><LogIn size={17} /> Sign in</>
          )}
        </button>
      </form>

      <div className="mt-3 sm:mt-6">
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link to="/signup" state={location.state} className="font-semibold hover:underline" style={{ color: 'var(--accent-blue)' }}>
            Create an account
          </Link>
        </p>
      </div>

      <div className="mt-3 border-t pt-3 sm:mt-4 sm:pt-4" style={{ borderColor: 'var(--border)' }}>
        <Link to="/optimizer" className="text-xs flex items-center gap-1.5 hover:underline"
          style={{ color: 'var(--text-muted)' }}>
          Tailor a resume without signing in <ArrowRight size={12} aria-hidden="true" />
        </Link>
      </div>
    </AuthLayout>
  )
}
