import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'customer', shopName: '', phone: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    setLoading(true)
    setError('')
    try {
      // Replace with actual API call
      // const res = await axios.post('/api/auth/register', form)
      const demoUser = { name: form.name, email: form.email }
      login(demoUser, 'demo-token-123', form.role)
      if (form.role === 'vendor') navigate('/vendor/dashboard')
      else navigate('/customer/dashboard')
    } catch (err) {
      setError('Registration failed. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-mint flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🛒</div>
          <h1 className="text-2xl font-bold text-textdark">Create Account</h1>
          <p className="text-textsec text-sm mt-1">Join LocalBasket today</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Role Selection */}
          <div className="flex gap-3">
            <button type="button" onClick={() => setForm({ ...form, role: 'customer' })}
              className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition ${form.role === 'customer' ? 'border-primary bg-mint text-primary' : 'border-gray-200 text-textsec'}`}>
              👤 Customer
            </button>
            <button type="button" onClick={() => setForm({ ...form, role: 'vendor' })}
              className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition ${form.role === 'vendor' ? 'border-primary bg-mint text-primary' : 'border-gray-200 text-textsec'}`}>
              🏪 Shop Owner
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Enter your full name"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition" />
          </div>

          {form.role === 'vendor' && (
            <div>
              <label className="block text-sm font-medium text-textdark mb-1">Shop Name</label>
              <input type="text" name="shopName" value={form.shopName} onChange={handleChange} required placeholder="Enter your shop name"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition" />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Phone Number</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 00000 00000"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition" />
          </div>

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Email Address</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition" />
          </div>

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Create a password"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition" />
          </div>

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Confirm Password</label>
            <input type="password" name="confirm" value={form.confirm} onChange={handleChange} required placeholder="Confirm your password"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition disabled:opacity-60">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-textsec mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-semibold hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage
