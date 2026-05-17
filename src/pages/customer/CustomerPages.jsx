import { useCart } from '../../context/CartContext'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { allProducts } from '../../data/products'

// ── Product Detail ──────────────────────────────────────────────
export function ProductDetailPage() {
  const { id } = useParams()
  const { addToCart, cartItems } = useCart()
  const navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('desc')
  const [review, setReview] = useState('')
  const [rating, setRating] = useState(5)

  // Find the product matching the URL id
  const product = allProducts.find(p => p._id === id) || allProducts[0]
  const inCart = cartItems.find(i => i._id === product._id)
  const sameShop = allProducts.filter(p => p.shopName === product.shopName && p._id !== product._id)
  const sameCategory = allProducts.filter(p => p.category === product.category && p.shopName !== product.shopName && p._id !== product._id)

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/customer/products" className="text-primary text-sm hover:underline mb-6 block">← Back to Products</Link>

        {/* Main Product Card */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-cover"
              onError={e => { e.target.src = 'https://placehold.co/600x400?text=' + encodeURIComponent(product.name) }}
            />
            <div className="p-8">
              <span className="bg-mint text-primary text-xs px-3 py-1 rounded-full font-medium">{product.category}</span>
              <h1 className="text-2xl font-bold text-textdark mt-3">{product.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-yellow-500">⭐ {product.rating}</span>
                <span className="text-textsec text-sm">({product.reviews} reviews)</span>
              </div>
              <p className="text-textsec text-sm mt-2">🏪 {product.shopName}</p>
              <div className="text-3xl font-bold text-primary mt-4">₹{product.price}</div>
              <p className="text-textsec text-sm mt-1">
                {product.stock > 0 ? `✅ In Stock (${product.stock} left)` : '❌ Out of Stock'}
              </p>

              <div className="flex items-center gap-3 mt-6">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-textdark hover:bg-gray-50 font-bold">−</button>
                  <span className="px-4 py-2 font-medium">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="px-4 py-2 text-textdark hover:bg-gray-50 font-bold">+</button>
                </div>
                <button
                  onClick={() => addToCart({ ...product, quantity: qty })}
                  className="flex-1 bg-accent text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
                >
                  {inCart ? '✅ Added to Cart' : '🛒 Add to Cart'}
                </button>
              </div>

              <button
                onClick={() => { addToCart({ ...product, quantity: qty }); navigate('/customer/checkout') }}
                className="block w-full text-center mt-3 bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-100 px-8 py-6">
            <div className="flex gap-4 mb-4">
              {['desc', 'reviews'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={"px-4 py-2 rounded-full text-sm font-medium transition " + (activeTab === tab ? 'bg-primary text-white' : 'text-textsec hover:bg-mint')}>
                  {tab === 'desc' ? 'Description' : 'Reviews'}
                </button>
              ))}
            </div>
            {activeTab === 'desc' ? (
              <p className="text-textsec leading-relaxed">{product.description}</p>
            ) : (
              <div>
                <div className="flex gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map(s => (
                    <button key={s} onClick={() => setRating(s)}
                      className={"text-2xl " + (s <= rating ? 'text-yellow-400' : 'text-gray-200')}>★</button>
                  ))}
                </div>
                <textarea value={review} onChange={e => setReview(e.target.value)} rows={3}
                  placeholder="Write your review..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary resize-none" />
                <button className="mt-2 bg-primary text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-textdark transition">
                  Submit Review
                </button>
              </div>
            )}
          </div>
        </div>

        {/* More from Same Shop */}
        {sameShop.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-textdark mb-1">🏪 More from {product.shopName}</h2>
            <p className="text-textsec text-sm mb-5">Other products from the same shop</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sameShop.slice(0, 4).map(p => (
                <div key={p._id}
                  onClick={() => { navigate('/customer/products/' + p._id); window.scrollTo(0, 0) }}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-softgreen/30 cursor-pointer">
                  <img src={p.image} alt={p.name} className="w-full h-32 object-cover"
                    onError={e => { e.target.src = 'https://placehold.co/300x200?text=' + encodeURIComponent(p.name) }} />
                  <div className="p-3">
                    <p className="text-xs text-textsec">🏪 {p.shopName}</p>
                    <h3 className="font-semibold text-textdark text-sm mt-1 line-clamp-2">{p.name}</h3>
                    <p className="text-xs text-textsec mt-1">⭐ {p.rating}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-primary font-bold">₹{p.price}</span>
                      <button onClick={e => { e.stopPropagation(); addToCart(p) }}
                        className="bg-accent text-white px-2 py-1 rounded-full text-xs hover:bg-orange-600 transition">
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Similar Products */}
        {sameCategory.length > 0 && (
          <div className="mt-10 mb-10">
            <h2 className="text-xl font-bold text-textdark mb-1">🥦 Similar Products</h2>
            <p className="text-textsec text-sm mb-5">More {product.category} from other shops</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sameCategory.slice(0, 4).map(p => (
                <div key={p._id}
                  onClick={() => { navigate('/customer/products/' + p._id); window.scrollTo(0, 0) }}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-softgreen/30 cursor-pointer">
                  <img src={p.image} alt={p.name} className="w-full h-32 object-cover"
                    onError={e => { e.target.src = 'https://placehold.co/300x200?text=' + encodeURIComponent(p.name) }} />
                  <div className="p-3">
                    <p className="text-xs text-textsec">🏪 {p.shopName}</p>
                    <h3 className="font-semibold text-textdark text-sm mt-1 line-clamp-2">{p.name}</h3>
                    <p className="text-xs text-textsec mt-1">⭐ {p.rating}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-primary font-bold">₹{p.price}</span>
                      <button onClick={e => { e.stopPropagation(); addToCart(p) }}
                        className="bg-accent text-white px-2 py-1 rounded-full text-xs hover:bg-orange-600 transition">
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

// ── All Products Data (kept for other pages that need it) ────────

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
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', pincode: '' })
  const [placed, setPlaced] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleOrder = (e) => {
    e.preventDefault()
    // Save order to localStorage so it shows in order history
    const newOrder = {
      id: 'ORD' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      items: cartItems.map(i => i.name),
      total: totalPrice,
      status: 'Being Packed',
      shop: cartItems[0]?.shopName || 'Local Shop',
      address: form.address + ', ' + form.city
    }
    const existing = JSON.parse(localStorage.getItem('myOrders') || '[]')
    localStorage.setItem('myOrders', JSON.stringify([newOrder, ...existing]))
    localStorage.setItem('deliveryAddress', form.address + ', ' + form.city)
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
                  { name: 'city', label: 'City', placeholder: 'Enter your city', cols: 2 },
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
              <div className="flex items-center gap-3 p-4 rounded-xl border-2 border-primary bg-mint">
                <span className="text-2xl">💵</span>
                <div>
                  <p className="font-semibold text-textdark">Cash on Delivery</p>
                  <p className="text-textsec text-xs mt-0.5">Pay with cash when your order arrives</p>
                </div>
              </div>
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
export function OrderHistoryPage() {
  // Load real orders from localStorage (placed by user) + fallback demo
  const storedOrders = JSON.parse(localStorage.getItem('myOrders') || '[]')
  const orders = storedOrders.length > 0 ? storedOrders : [
    { id: 'ORD001', date: '2026-05-01', items: ['Fresh Tomatoes', 'Spinach'], total: 55, status: 'Delivered', shop: 'Green Valley Store' },
  ]

  const statusColor = (s) => {
    if (s === 'Delivered') return 'bg-green-100 text-green-700'
    if (s === 'Ready') return 'bg-blue-100 text-blue-700'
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
            {orders.map((order, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-textdark">#{order.id}</p>
                    <p className="text-textsec text-sm">📅 {order.date} • 🏪 {order.shop}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(order.status)}`}>{order.status}</span>
                </div>
                <p className="text-textsec text-sm mb-3">Items: {Array.isArray(order.items) ? order.items.join(', ') : order.items}</p>
                <span className="font-bold text-primary text-lg">₹{order.total}</span>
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
    { label: 'Order Placed', done: true, icon: '📝', desc: 'Your order has been placed successfully' },
    { label: 'Order Confirmed', done: true, icon: '✅', desc: 'Shop owner has confirmed your order' },
    { label: 'Being Packed', done: true, icon: '📦', desc: 'Your items are being packed carefully' },
    { label: 'Order is Ready', done: false, icon: '🎉', desc: 'Your order is packed and ready for pickup' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/customer/orders" className="text-primary text-sm hover:underline mb-6 block">← Back to Orders</Link>
        <div className="bg-white rounded-3xl shadow-sm p-8">
          <h1 className="text-2xl font-bold text-textdark mb-2">Order Status</h1>
          <p className="text-textsec text-sm mb-8">You will be notified when your order is ready</p>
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
                  <p className="text-xs text-textsec mt-1">{step.done ? step.desc : 'Pending'}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-mint rounded-2xl p-5 mt-4">
            <h3 className="font-bold text-textdark mb-2">📍 Delivery Address</h3>
            <p className="text-textsec text-sm">{localStorage.getItem('deliveryAddress') || 'Your saved delivery address'}</p>
            <div className="mt-3 bg-white rounded-xl p-3 border border-softgreen">
              <p className="text-primary font-medium text-sm">🔔 You will be notified once your order is packed and ready.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Profile Page ─────────────────────────────────────────────────
export function ProfilePage() {
  const { user } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+91 98765 43210',
    address: '123, Gandhi Nagar, Nashik - 422001',
  })
  const [saved, setSaved] = useState(false)
  const [editMode, setEditMode] = useState(false)

  const avatarLetter = form.name ? form.name.charAt(0).toUpperCase() : '?'

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
    setEditMode(false)
    setTimeout(() => setSaved(false), 2000)
  }

  const storedOrders = JSON.parse(localStorage.getItem('myOrders') || '[]')
  const profileOrders = storedOrders.length > 0 ? storedOrders.slice(0, 3) : [
    { id: 'ORD001', date: '2026-05-01', items: ['Fresh Tomatoes', 'Spinach'], total: 55, status: 'Delivered' },
  ]

  const statusColor = (s) => {
    if (s === 'Delivered') return 'bg-green-100 text-green-700'
    if (s === 'Ready') return 'bg-blue-100 text-blue-700'
    if (s === 'Cancelled') return 'bg-red-100 text-red-700'
    return 'bg-yellow-100 text-yellow-700'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">

        <div className="bg-gradient-to-r from-primary to-textdark rounded-3xl p-8 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-white text-primary flex items-center justify-center text-4xl font-bold shadow-lg flex-shrink-0">
            {avatarLetter}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{form.name}</h1>
            <p className="text-softgreen text-sm mt-1">{form.email}</p>
            <p className="text-softgreen text-sm">📞 {form.phone}</p>
          </div>
        </div>

        {saved && (
          <div className="bg-mint border border-softgreen text-primary px-4 py-3 rounded-xl text-sm">
            ✅ Profile updated successfully!
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-sm p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-textdark">Personal Information</h2>
            <button onClick={() => setEditMode(!editMode)}
              className="text-primary text-sm font-medium border border-primary px-4 py-1.5 rounded-full hover:bg-mint transition">
              {editMode ? 'Cancel' : '✏️ Edit'}
            </button>
          </div>

          {editMode ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: 'name', label: 'Full Name', type: 'text' },
                { name: 'email', label: 'Email Address', type: 'email' },
                { name: 'phone', label: 'Phone Number', type: 'tel' },
                { name: 'address', label: 'Address', type: 'text' },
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
          ) : (
            <div className="space-y-4">
              {[
                { icon: '👤', label: 'Full Name', value: form.name },
                { icon: '📧', label: 'Email Address', value: form.email },
                { icon: '📞', label: 'Phone Number', value: form.phone },
                { icon: '📍', label: 'Address', value: form.address },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-textsec font-medium uppercase tracking-wide">{item.label}</p>
                    <p className="text-textdark font-medium mt-0.5">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl shadow-sm p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-textdark">Order History</h2>
            <Link to="/customer/orders" className="text-primary text-sm hover:underline">View All →</Link>
          </div>
          <div className="space-y-3">
            {profileOrders.map((order, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-4 hover:border-softgreen transition">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-textdark text-sm">#{order.id}</p>
                    <p className="text-textsec text-xs mt-0.5">📅 {order.date}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(order.status)}`}>{order.status}</span>
                </div>
                <p className="text-textsec text-xs">Items: {Array.isArray(order.items) ? order.items.join(', ') : order.items}</p>
                <span className="font-bold text-primary mt-2 block">₹{order.total}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}