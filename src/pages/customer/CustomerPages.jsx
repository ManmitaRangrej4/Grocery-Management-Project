import { useCart } from '../../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

// ── Product Detail ──────────────────────────────────────────────
const sampleProduct = {
  _id: '1', name: 'Fresh Tomatoes 1kg', price: 30, category: 'Vegetables',
  shopName: 'Green Valley Store', image: 'https://images.unsplash.com/photo-1546094096-0df4bcabd337?w=600&h=400&fit=crop',
  stock: 10, rating: 4.5, reviews: 128,
  description: 'Farm fresh tomatoes sourced directly from local farmers. Rich in vitamins and antioxidants. Perfect for curries, salads, and cooking.',
}

export function ProductDetailPage() {
  const { addToCart, cartItems } = useCart()
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('desc')
  const [review, setReview] = useState('')
  const [rating, setRating] = useState(5)

  const inCart = cartItems.find(i => i._id === sampleProduct._id)

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/customer/products" className="text-primary text-sm hover:underline mb-6 block">← Back to Products</Link>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <img src={sampleProduct.image} alt={sampleProduct.name} className="w-full h-80 object-cover" />
            <div className="p-8">
              <span className="bg-mint text-primary text-xs px-3 py-1 rounded-full font-medium">{sampleProduct.category}</span>
              <h1 className="text-2xl font-bold text-textdark mt-3">{sampleProduct.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-yellow-500">⭐ {sampleProduct.rating}</span>
                <span className="text-textsec text-sm">({sampleProduct.reviews} reviews)</span>
              </div>
              <p className="text-textsec text-sm mt-2">🏪 {sampleProduct.shopName}</p>
              <div className="text-3xl font-bold text-primary mt-4">₹{sampleProduct.price}</div>
              <p className="text-textsec text-sm mt-1">{sampleProduct.stock > 0 ? `✅ In Stock (${sampleProduct.stock} left)` : '❌ Out of Stock'}</p>

              <div className="flex items-center gap-3 mt-6">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-textdark hover:bg-gray-50 font-bold">−</button>
                  <span className="px-4 py-2 font-medium">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="px-4 py-2 text-textdark hover:bg-gray-50 font-bold">+</button>
                </div>
                <button onClick={() => addToCart({ ...sampleProduct, quantity: qty })}
                  className="flex-1 bg-accent text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition">
                  {inCart ? '✅ Added to Cart' : '🛒 Add to Cart'}
                </button>
              </div>

              <Link to="/customer/cart" className="block text-center mt-3 bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition">
                Buy Now
              </Link>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-100 px-8 py-6">
            <div className="flex gap-4 mb-4">
              {['desc', 'reviews'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeTab === tab ? 'bg-primary text-white' : 'text-textsec hover:bg-mint'}`}>
                  {tab === 'desc' ? 'Description' : 'Reviews'}
                </button>
              ))}
            </div>
            {activeTab === 'desc' ? (
              <p className="text-textsec leading-relaxed">{sampleProduct.description}</p>
            ) : (
              <div>
                <div className="flex gap-2 mb-4">
                  {[1,2,3,4,5].map(s => (
                    <button key={s} onClick={() => setRating(s)} className={`text-2xl ${s <= rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</button>
                  ))}
                </div>
                <textarea value={review} onChange={e => setReview(e.target.value)} rows={3} placeholder="Write your review..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary resize-none" />
                <button className="mt-2 bg-primary text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-textdark transition">Submit Review</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Cart Page ────────────────────────────────────────────────────
export function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()

  if (cartItems.length === 0) return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl mb-6">🛒</div>
      <h2 className="text-2xl font-bold text-textdark mb-2">Your cart is empty!</h2>
      <p className="text-textsec mb-6">Add some fresh groceries to get started</p>
      <Link to="/customer/products" className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-textdark transition">Shop Now</Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">My Cart ({cartItems.length} items)</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            {cartItems.map(item => (
              <div key={item._id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                <img src={item.image || 'https://via.placeholder.com/80'} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                <div className="flex-1">
                  <h3 className="font-semibold text-textdark">{item.name}</h3>
                  <p className="text-textsec text-sm">🏪 {item.shopName}</p>
                  <p className="text-primary font-bold mt-1">₹{item.price}</p>
                </div>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="px-3 py-2 hover:bg-gray-50 font-bold text-textdark">−</button>
                  <span className="px-3 py-2 font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-3 py-2 hover:bg-gray-50 font-bold text-textdark">+</button>
                </div>
                <div className="text-right">
                  <p className="font-bold text-textdark">₹{item.price * item.quantity}</p>
                  <button onClick={() => removeFromCart(item._id)} className="text-red-500 text-xs mt-1 hover:underline">Remove</button>
                </div>
              </div>
            ))}
            <button onClick={clearCart} className="text-red-500 text-sm hover:underline">Clear Cart</button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-24">
            <h3 className="font-bold text-textdark mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm text-textsec">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{totalPrice}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span className="text-green-600">Free</span></div>
              <div className="flex justify-between"><span>Discount</span><span className="text-accent">−₹0</span></div>
            </div>
            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-textdark">
              <span>Total</span><span className="text-primary text-lg">₹{totalPrice}</span>
            </div>
            <button onClick={() => navigate('/customer/checkout')}
              className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition mt-5">
              Proceed to Checkout →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Checkout Page ────────────────────────────────────────────────
export function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', pincode: '', payment: 'cod' })
  const [placed, setPlaced] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleOrder = (e) => {
    e.preventDefault()
    clearCart()
    setPlaced(true)
    setTimeout(() => navigate('/customer/orders'), 3000)
  }

  if (placed) return (
    <div className="min-h-screen bg-mint flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl mb-6 animate-bounce">🎉</div>
      <h2 className="text-3xl font-bold text-textdark mb-2">Order Placed Successfully!</h2>
      <p className="text-textsec">Redirecting to your orders...</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">Checkout</h1>
        <form onSubmit={handleOrder} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-textdark mb-4">Delivery Address</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'name', label: 'Full Name', placeholder: 'Your full name', cols: 2 },
                  { name: 'phone', label: 'Phone Number', placeholder: '+91 00000 00000', cols: 1 },
                  { name: 'pincode', label: 'Pincode', placeholder: '422001', cols: 1 },
                  { name: 'address', label: 'Full Address', placeholder: 'House no, Street, Area', cols: 2 },
                  { name: 'city', label: 'City', placeholder: 'Nashik', cols: 2 },
                ].map(field => (
                  <div key={field.name} className={`col-span-${field.cols}`}>
                    <label className="block text-sm font-medium text-textdark mb-1">{field.label}</label>
                    <input name={field.name} value={form[field.name]} onChange={handleChange} required placeholder={field.placeholder}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-textdark mb-4">Payment Method</h3>
              {[
                { value: 'cod', label: '💵 Cash on Delivery' },
                { value: 'upi', label: '📱 UPI Payment' },
                { value: 'card', label: '💳 Credit / Debit Card' },
              ].map(pm => (
                <label key={pm.value} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer mb-3 transition ${form.payment === pm.value ? 'border-primary bg-mint' : 'border-gray-200'}`}>
                  <input type="radio" name="payment" value={pm.value} checked={form.payment === pm.value} onChange={handleChange} className="accent-primary" />
                  <span className="font-medium text-textdark">{pm.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-24">
            <h3 className="font-bold text-textdark mb-4">Order Summary</h3>
            {cartItems.map(item => (
              <div key={item._id} className="flex justify-between text-sm text-textsec mb-2">
                <span className="line-clamp-1">{item.name} ×{item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-textdark">
              <span>Total</span><span className="text-primary">₹{totalPrice}</span>
            </div>
            <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition mt-5">
              Place Order 🎉
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Order History ────────────────────────────────────────────────
const orders = [
  { id: 'ORD001', date: '2026-05-01', items: ['Fresh Tomatoes', 'Spinach', 'Onions'], total: 95, status: 'Delivered', shop: 'Green Valley Store' },
  { id: 'ORD002', date: '2026-05-04', items: ['Milk', 'Paneer', 'Curd'], total: 195, status: 'On the Way', shop: 'Daily Fresh' },
  { id: 'ORD003', date: '2026-05-06', items: ['Bread', 'Chips'], total: 75, status: 'Processing', shop: 'Bakers Corner' },
]

export function OrderHistoryPage() {
  const statusColor = (s) => {
    if (s === 'Delivered') return 'bg-green-100 text-green-700'
    if (s === 'On the Way') return 'bg-blue-100 text-blue-700'
    if (s === 'Cancelled') return 'bg-red-100 text-red-700'
    return 'bg-yellow-100 text-yellow-700'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">My Orders</h1>
        {orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-textsec">No orders yet. Start shopping!</p>
            <Link to="/customer/products" className="mt-4 inline-block bg-primary text-white px-6 py-2 rounded-full">Shop Now</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-textdark">#{order.id}</p>
                    <p className="text-textsec text-sm">📅 {order.date} • 🏪 {order.shop}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(order.status)}`}>{order.status}</span>
                </div>
                <p className="text-textsec text-sm mb-3">Items: {order.items.join(', ')}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary text-lg">₹{order.total}</span>
                  <Link to={`/customer/orders/${order.id}`} className="text-primary text-sm hover:underline">Track Order →</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Order Tracking ───────────────────────────────────────────────
export function OrderTrackingPage() {
  const steps = [
    { label: 'Order Placed', done: true, icon: '📝' },
    { label: 'Order Confirmed', done: true, icon: '✅' },
    { label: 'Being Packed', done: true, icon: '📦' },
    { label: 'Out for Delivery', done: false, icon: '🚚' },
    { label: 'Delivered', done: false, icon: '🎉' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/customer/orders" className="text-primary text-sm hover:underline mb-6 block">← Back to Orders</Link>
        <div className="bg-white rounded-3xl shadow-sm p-8">
          <h1 className="text-2xl font-bold text-textdark mb-2">Track Order</h1>
          <p className="text-textsec text-sm mb-8">Order #ORD002 • Estimated delivery: Today by 6 PM</p>

          <div className="relative">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4 mb-6 relative">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 z-10 ${step.done ? 'bg-primary' : 'bg-gray-100'}`}>
                  {step.icon}
                </div>
                {i < steps.length - 1 && (
                  <div className={`absolute left-5 top-10 w-0.5 h-6 ${step.done ? 'bg-primary' : 'bg-gray-200'}`} />
                )}
                <div className="pt-2">
                  <p className={`font-medium ${step.done ? 'text-primary' : 'text-textsec'}`}>{step.label}</p>
                  {step.done && <p className="text-xs text-textsec mt-1">Completed</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-mint rounded-2xl p-5 mt-4">
            <h3 className="font-bold text-textdark mb-2">Delivery Details</h3>
            <p className="text-textsec text-sm">📍 Your saved address, Nashik</p>
            <p className="text-textsec text-sm mt-1">🚚 Estimated: Today by 6:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Profile Page ─────────────────────────────────────────────────
export function ProfilePage() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: user?.name || 'Demo User', email: user?.email || 'demo@email.com', phone: '+91 98765 43210' })
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">My Profile</h1>

        <div className="bg-white rounded-3xl shadow-sm p-8 mb-6">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 bg-mint rounded-full flex items-center justify-center text-4xl">👤</div>
            <div>
              <h2 className="text-xl font-bold text-textdark">{form.name}</h2>
              <p className="text-textsec text-sm">{form.email}</p>
            </div>
          </div>

          {saved && <div className="bg-mint border border-softgreen text-primary px-4 py-3 rounded-xl text-sm mb-4">✅ Profile updated successfully!</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { name: 'name', label: 'Full Name', type: 'text' },
              { name: 'email', label: 'Email Address', type: 'email' },
              { name: 'phone', label: 'Phone Number', type: 'tel' },
            ].map(field => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-textdark mb-1">{field.label}</label>
                <input type={field.type} name={field.name} value={form[field.name]}
                  onChange={e => setForm({ ...form, [e.target.name]: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
              </div>
            ))}
            <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-textdark transition">
              Save Changes
            </button>
          </form>
        </div>

        <div className="bg-white rounded-3xl shadow-sm p-6">
          <h3 className="font-bold text-textdark mb-4">Saved Addresses</h3>
          <div className="bg-mint rounded-2xl p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-textdark text-sm">🏠 Home</p>
              <p className="text-textsec text-xs mt-1">123, Gandhi Nagar, Nashik - 422001</p>
            </div>
            <button className="text-primary text-sm hover:underline">Edit</button>
          </div>
          <button className="mt-3 text-primary text-sm hover:underline">+ Add New Address</button>
        </div>
      </div>
    </div>
  )
}
