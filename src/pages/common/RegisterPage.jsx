import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function RegisterPage() {
  const { login, saveRegisteredUser } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    role: 'customer',
    name: '',
    ownerName: '',
    email: '',
    password: '',
    confirm: '',
    shopName: '',
    phone: '',
    shopPhone: '',
    address: '',
    shopAddress: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'phone' || name === 'shopPhone') {
      const digitsOnly = value.replace(/\D/g, '')
      setForm({ ...form, [name]: digitsOnly })
      return
    }
    setForm({ ...form, [name]: value })
  }

  const validateForm = () => {
    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return false
    }

    const phoneField = form.role === 'vendor' ? form.shopPhone : form.phone
    if (!phoneField || phoneField.length < 10 || phoneField.length > 15) {
      setError('Please enter a valid phone number with 10 to 15 digits')
      return false
    }

    if (form.role === 'customer') {
      if (!form.name.trim() || !form.email.trim() || !form.address.trim()) {
        setError('Please fill all required fields for customer registration')
        return false
      }
    } else {
      if (!form.ownerName.trim() || !form.shopName.trim() || !form.shopAddress.trim() || !form.email.trim()) {
        setError('Please fill all required fields for shop owner registration')
        return false
      }
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    setError('')

    try {
      const demoUser = {
        name: form.role === 'vendor' ? form.ownerName : form.name,
        email: form.email,
        role: form.role,
        phone: form.role === 'vendor' ? form.shopPhone : form.phone,
        address: form.role === 'vendor' ? form.shopAddress : form.address,
        shopName: form.role === 'vendor' ? form.shopName : undefined
      }

      saveRegisteredUser(demoUser)
      login(demoUser, 'demo-token-123', form.role, true)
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

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, role: 'customer' })}
              className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition ${form.role === 'customer' ? 'border-primary bg-mint text-primary' : 'border-gray-200 text-textsec'}`}>
              👤 Customer
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, role: 'vendor' })}
              className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition ${form.role === 'vendor' ? 'border-primary bg-mint text-primary' : 'border-gray-200 text-textsec'}`}>
              🏪 Shop Owner
            </button>
          </div>

          {form.role === 'customer' && (
            <>
              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  maxLength="15"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Address</label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Enter your delivery address"
                  className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition resize-none"
                />
              </div>
            </>
          )}

          {form.role === 'vendor' && (
            <>
              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Owner Name</label>
                <input
                  type="text"
                  name="ownerName"
                  value={form.ownerName}
                  onChange={handleChange}
                  required
                  placeholder="Enter shop owner's name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Shop Name</label>
                <input
                  type="text"
                  name="shopName"
                  value={form.shopName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your shop name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Shop Phone Number</label>
                <input
                  type="tel"
                  name="shopPhone"
                  inputMode="numeric"
                  maxLength="15"
                  value={form.shopPhone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your shop phone number"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Shop Address</label>
                <textarea
                  name="shopAddress"
                  value={form.shopAddress}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Enter your shop address"
                  className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition resize-none"
                />
              </div>
            </>
          )}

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
              placeholder="Create a password"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textdark mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
              required
              placeholder="Confirm your password"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-mint transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition disabled:opacity-60"
          >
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
