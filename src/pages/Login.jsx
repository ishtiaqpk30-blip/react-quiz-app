import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiUser, FiMail, FiLogIn } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({})

  function validate() {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name (min 2 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    login(form)
    toast.success(`Welcome, ${form.name.split(' ')[0]}!`)
    const dest = location.state?.from?.pathname || '/dashboard'
    navigate(dest, { replace: true })
  }

  return (
    <div className="page-container d-flex align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
      <div className="glass-card p-4 p-md-5 fade-in" style={{ maxWidth: 440, width: '100%' }}>
        <h2 className="mb-1">Sign in to Quizory</h2>
        <p style={{ color: 'var(--text-muted)' }}>Enter your details to start your quiz session.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Full Name</label>
            <div className="d-flex align-items-center gap-2 glass-panel px-3" style={{ borderRadius: 12 }}>
              <FiUser style={{ color: 'var(--text-muted)' }} />
              <input
                className="form-control border-0 bg-transparent shadow-none"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>
            {errors.name && <div className="text-danger mt-1" style={{ fontSize: '0.8rem' }}>{errors.name}</div>}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Email Address</label>
            <div className="d-flex align-items-center gap-2 glass-panel px-3" style={{ borderRadius: 12 }}>
              <FiMail style={{ color: 'var(--text-muted)' }} />
              <input
                type="email"
                className="form-control border-0 bg-transparent shadow-none"
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </div>
            {errors.email && <div className="text-danger mt-1" style={{ fontSize: '0.8rem' }}>{errors.email}</div>}
          </div>

          <button type="submit" className="btn-quiz btn-quiz-primary w-100 justify-content-center">
            <FiLogIn /> Continue to Dashboard
          </button>
        </form>
      </div>
    </div>
  )
}
