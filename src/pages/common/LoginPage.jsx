import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function LoginPage() {
  const { login, getRegisteredUser } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', role: 'customer' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      // Demo login - replace with actual API call
      const registeredUser = getRegisteredUser(form.email)
      if (!registeredUser) {
        setError('Invalid email or password')
        setLoading(false)
        return
      }
      login(registeredUser, 'demo-token-123', form.role, false)
      if (form.role === 'vendor') navigate('/vendor/dashboard')
      else navigate('/customer/dashboard')
    } catch (err) {
      setError('Invalid email or password')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-mint flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🛒</div>
          <h1 className="text-2xl font-bold text-textdark">Welcome Back!</h1>
          <p className="text-textsec text-sm mt-1">Login to your LocalBasket account</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Role Selection */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, role: 'customer' })}
              className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition ${form.role === 'customer' ? 'border-primary bg-mint text-primary' : 'border-gray-200 text-textsec'}`}
            >
              👤 Customer
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, role: 'vendor' })}
              className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition ${form.role === 'vendor' ? 'border-primary bg-mint text-primary' : 'border-gray-200 text-textsec'}`}
            >
              🏪 Shop Owner
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
            />
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-primary text-sm hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-textsec mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-semibold hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage
