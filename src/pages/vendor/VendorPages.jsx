import { useState } from 'react'
import { Link } from 'react-router-dom'

const initialProducts = [
  { id: 'P1', name: 'Fresh Tomatoes 1kg', category: 'Vegetables', price: 30, stock: 10, image: 'https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=600&h=400&fit=crop', available: true },
  { id: 'P2', name: 'Organic Milk 1L', category: 'Dairy', price: 65, stock: 5, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=80&h=80&fit=crop', available: true },
  { id: 'P3', name: 'Whole Wheat Bread', category: 'Bakery', price: 45, stock: 8, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=80&h=80&fit=crop', available: true },
  { id: 'P4', name: 'Fresh Apples 1kg', category: 'Fruits', price: 120, stock: 2, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=80&h=80&fit=crop', available: false },
]

const categories = ['Vegetables', 'Fruits', 'Dairy', 'Bakery', 'Snacks', 'Beverages', 'Grains', 'Meat']

// ── Product Management ────────────────────────────────────────────
export function ProductManagementPage() {
  const [products, setProducts] = useState(initialProducts)
  const [showForm, setShowForm] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [form, setForm] = useState({ name: '', category: 'Vegetables', price: '', stock: '', available: true, image: '' })
  const [imagePreview, setImagePreview] = useState(null)
  const [search, setSearch] = useState('')

  const handleChange = e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm({ ...form, [e.target.name]: val })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result)
      setForm(prev => ({ ...prev, image: reader.result }))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const productImage = form.image || 'https://placehold.co/80x80?text=' + encodeURIComponent(form.name)
    if (editProduct) {
      setProducts(products.map(p => p.id === editProduct.id ? { ...p, ...form, image: productImage } : p))
      setEditProduct(null)
    } else {
      setProducts([...products, { ...form, id: 'P' + Date.now(), image: productImage }])
    }
    setForm({ name: '', category: 'Vegetables', price: '', stock: '', available: true, image: '' })
    setImagePreview(null)
    setShowForm(false)
  }

  const handleEdit = (product) => {
    setEditProduct(product)
    setForm({ name: product.name, category: product.category, price: product.price, stock: product.stock, available: product.available, image: product.image })
    setImagePreview(product.image)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) setProducts(products.filter(p => p.id !== id))
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-textdark">Product Management</h1>
          <button onClick={() => {
            setShowForm(!showForm)
            setEditProduct(null)
            setForm({ name: '', category: 'Vegetables', price: '', stock: '', available: true, image: '' })
            setImagePreview(null)
          }}
            className="bg-primary text-white px-5 py-2 rounded-full font-medium hover:bg-textdark transition">
            {showForm ? '✕ Cancel' : '+ Add Product'}
          </button>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="bg-white rounded-3xl shadow-sm p-8 mb-6">
            <h2 className="text-lg font-bold text-textdark mb-6">{editProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Product Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-textdark mb-1">Product Name</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Fresh Tomatoes 1kg"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Category</label>
                <select name="category" value={form.category} onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary">
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Price (₹)</label>
                <input name="price" type="number" value={form.price} onChange={handleChange} required placeholder="0"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Stock Quantity</label>
                <input name="stock" type="number" value={form.stock} onChange={handleChange} required placeholder="0"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
              </div>

              {/* Available */}
              <div className="flex items-center gap-3 mt-2">
                <input type="checkbox" name="available" checked={form.available} onChange={handleChange} className="accent-primary w-4 h-4" />
                <label className="text-sm font-medium text-textdark">Available for Sale</label>
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-textdark mb-2">Product Image</label>
                <div className="flex items-start gap-5">
                  {/* Upload Box */}
                  <label className="flex flex-col items-center justify-center w-40 h-40 border-2 border-dashed border-softgreen rounded-2xl cursor-pointer hover:bg-mint transition bg-gray-50 flex-shrink-0">
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                      <div className="text-center">
                        <div className="text-4xl mb-2">📷</div>
                        <p className="text-xs text-textsec font-medium">Click to Upload</p>
                        <p className="text-xs text-textsec mt-1">JPG, PNG, WEBP</p>
                      </div>
                    )}
                  </label>

                  {/* Instructions */}
                  <div className="flex-1">
                    <p className="text-sm text-textsec leading-relaxed">
                      Upload a clear image of your product. This will be shown to customers when they browse and view product details.
                    </p>
                    <ul className="mt-3 space-y-1 text-xs text-textsec">
                      <li>✅ Use a clear, well-lit photo</li>
                      <li>✅ Show the actual product</li>
                      <li>✅ Recommended: square image</li>
                      <li>✅ Max size: 5MB</li>
                    </ul>
                    {imagePreview && (
                      <button
                        type="button"
                        onClick={() => { setImagePreview(null); setForm(prev => ({ ...prev, image: '' })) }}
                        className="mt-3 text-red-500 text-xs hover:underline"
                      >
                        ✕ Remove Image
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="md:col-span-2">
                <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-textdark transition">
                  {editProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 flex items-center gap-3">
          <span>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
            className="flex-1 outline-none text-sm text-textdark" />
          <span className="text-textsec text-sm">{filtered.length} products</span>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-mint">
                <tr>
                  {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-4 text-sm font-semibold text-textdark">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((product, i) => (
                  <tr key={product.id} className={`border-t border-gray-50 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-medium text-textdark text-sm">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-textsec text-sm">{product.category}</td>
                    <td className="px-5 py-4 font-semibold text-primary">₹{product.price}</td>
                    <td className="px-5 py-4">
                      <span className={`text-sm font-medium ${product.stock <= 3 ? 'text-red-500' : 'text-textdark'}`}>
                        {product.stock <= 3 && '⚠️ '}{product.stock}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${product.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.available ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(product)} className="text-blue-500 hover:underline text-sm">Edit</button>
                        <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:underline text-sm">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Inventory Management ──────────────────────────────────────────
export function InventoryManagementPage() {
  const [products, setProducts] = useState(initialProducts)

  const updateStock = (id, newStock) => {
    setProducts(products.map(p => p.id === id ? { ...p, stock: Math.max(0, newStock) } : p))
  }

  const toggleAvailability = (id) => {
    setProducts(products.map(p => p.id === id ? { ...p, available: !p.available } : p))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">Inventory Management</h1>

        {/* Low Stock Banner */}
        {products.some(p => p.stock <= 3) && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
            <p className="text-red-700 font-medium">⚠️ {products.filter(p => p.stock <= 3).length} products are running low on stock!</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-mint">
                <tr>
                  {['Product', 'Category', 'Current Stock', 'Update Stock', 'Availability'].map(h => (
                    <th key={h} className="text-left px-5 py-4 text-sm font-semibold text-textdark">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((product, i) => (
                  <tr key={product.id} className={`border-t border-gray-50 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-medium text-textdark text-sm">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-textsec text-sm">{product.category}</td>
                    <td className="px-5 py-4">
                      <span className={`font-bold text-lg ${product.stock <= 3 ? 'text-red-500' : product.stock <= 10 ? 'text-yellow-500' : 'text-green-600'}`}>
                        {product.stock}
                      </span>
                      {product.stock <= 3 && <span className="ml-2 text-xs text-red-500">Low!</span>}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateStock(product.id, product.stock - 1)}
                          className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 font-bold text-textdark">−</button>
                        <input type="number" value={product.stock} onChange={e => updateStock(product.id, parseInt(e.target.value) || 0)}
                          className="w-16 text-center border border-gray-200 rounded-lg px-2 py-1 text-sm outline-none focus:border-primary" />
                        <button onClick={() => updateStock(product.id, product.stock + 1)}
                          className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 font-bold text-textdark">+</button>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <button onClick={() => toggleAvailability(product.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition ${product.available ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
                        {product.available ? '✅ Available' : '❌ Unavailable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Order Management ──────────────────────────────────────────────
const vendorOrders = [
  { id: 'ORD101', customer: 'Priya Sharma', phone: '9876543210', items: ['Fresh Tomatoes', 'Spinach'], total: 195, status: 'New', date: '2026-05-06', address: 'Nashik Road, Nashik' },
  { id: 'ORD102', customer: 'Rahul Mehta', phone: '9823456789', items: ['Milk', 'Paneer'], total: 150, status: 'Accepted', date: '2026-05-05', address: 'College Road, Nashik' },
  { id: 'ORD103', customer: 'Anjali Patil', phone: '9012345678', items: ['Apples', 'Bananas', 'Grapes'], total: 420, status: 'Completed', date: '2026-05-04', address: 'Gangapur Road, Nashik' },
  { id: 'ORD104', customer: 'Sanjay Kumar', phone: '9765432100', items: ['Bread'], total: 45, status: 'Cancelled', date: '2026-05-03', address: 'Trimbak Road, Nashik' },
]

export function OrderManagementPage() {
  const [orders, setOrders] = useState(vendorOrders)
  const [activeTab, setActiveTab] = useState('All')
  const tabs = ['All', 'New', 'Accepted', 'Completed', 'Cancelled']

  const updateStatus = (id, status) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o))
  }

  const filtered = activeTab === 'All' ? orders : orders.filter(o => o.status === activeTab)

  const statusColor = (s) => {
    if (s === 'New') return 'bg-blue-100 text-blue-700'
    if (s === 'Accepted') return 'bg-yellow-100 text-yellow-700'
    if (s === 'Completed') return 'bg-green-100 text-green-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">Order Management</h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${activeTab === tab ? 'bg-primary text-white' : 'bg-white text-textsec hover:bg-mint'}`}>
              {tab} ({tab === 'All' ? orders.length : orders.filter(o => o.status === tab).length})
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map(order => (
            <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <p className="font-bold text-textdark">#{order.id}</p>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor(order.status)}`}>{order.status}</span>
                  </div>
                  <p className="text-textsec text-sm">👤 {order.customer} • 📞 {order.phone}</p>
                  <p className="text-textsec text-sm">📍 {order.address}</p>
                  <p className="text-textsec text-sm mt-1">Items: {order.items.join(', ')}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary text-lg">₹{order.total}</p>
                  <p className="text-textsec text-xs">{order.date}</p>
                  {order.status === 'New' && (
                    <div className="flex gap-2 mt-2 justify-end">
                      <button onClick={() => updateStatus(order.id, 'Accepted')}
                        className="bg-green-500 text-white px-4 py-1 rounded-full text-sm hover:bg-green-600 transition">Accept</button>
                      <button onClick={() => updateStatus(order.id, 'Cancelled')}
                        className="bg-red-500 text-white px-4 py-1 rounded-full text-sm hover:bg-red-600 transition">Reject</button>
                    </div>
                  )}
                  {order.status === 'Accepted' && (
                    <button onClick={() => updateStatus(order.id, 'Completed')}
                      className="mt-2 bg-primary text-white px-4 py-1 rounded-full text-sm hover:bg-textdark transition">Mark Delivered</button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-textsec">
              <div className="text-5xl mb-3">📭</div>
              <p>No {activeTab.toLowerCase()} orders found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Sales & Reports ───────────────────────────────────────────────
export function SalesReportsPage() {
  const [period, setPeriod] = useState('daily')

  const dailySales = [
    { day: 'Mon', revenue: 1200 }, { day: 'Tue', revenue: 1800 },
    { day: 'Wed', revenue: 950 }, { day: 'Thu', revenue: 2100 },
    { day: 'Fri', revenue: 1600 }, { day: 'Sat', revenue: 2800 }, { day: 'Sun', revenue: 2200 },
  ]

  const bestSellers = [
    { name: 'Organic Milk 1L', sold: 48, revenue: 3120 },
    { name: 'Fresh Tomatoes 1kg', sold: 62, revenue: 1860 },
    { name: 'Paneer 200g', sold: 35, revenue: 2975 },
    { name: 'Whole Wheat Bread', sold: 40, revenue: 1800 },
    { name: 'Basmati Rice 5kg', sold: 22, revenue: 7700 },
  ]

  const maxRevenue = Math.max(...dailySales.map(d => d.revenue))

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">Sales & Reports</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Today's Revenue", value: '₹2,200', icon: '💰', change: '+12%' },
            { label: 'Orders Today', value: '18', icon: '🛒', change: '+5%' },
            { label: 'Monthly Revenue', value: '₹28,450', icon: '📈', change: '+8%' },
            { label: 'Total Products Sold', value: '342', icon: '📦', change: '+15%' },
          ].map((card, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="text-2xl mb-2">{card.icon}</div>
              <div className="text-xl font-bold text-textdark">{card.value}</div>
              <div className="text-textsec text-sm">{card.label}</div>
              <div className="text-green-600 text-xs mt-1 font-medium">{card.change} this week</div>
            </div>
          ))}
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-textdark">Revenue Overview</h2>
            <div className="flex gap-2">
              {['daily', 'monthly'].map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-4 py-1 rounded-full text-sm font-medium transition capitalize ${period === p ? 'bg-primary text-white' : 'bg-gray-100 text-textsec'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-3 h-48">
            {dailySales.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-textsec">₹{d.revenue}</span>
                <div className="w-full bg-primary rounded-t-lg transition-all"
                  style={{ height: `${(d.revenue / maxRevenue) * 160}px` }} />
                <span className="text-xs text-textsec">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Best Sellers */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-bold text-textdark">Best Selling Products</h2>
          </div>
          <table className="w-full">
            <thead className="bg-mint">
              <tr>
                {['#', 'Product', 'Units Sold', 'Revenue'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-sm font-semibold text-textdark">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bestSellers.map((item, i) => (
                <tr key={i} className="border-t border-gray-50">
                  <td className="px-5 py-4 text-textsec font-medium">{i + 1}</td>
                  <td className="px-5 py-4 font-medium text-textdark">{item.name}</td>
                  <td className="px-5 py-4 text-textsec">{item.sold} units</td>
                  <td className="px-5 py-4 font-bold text-primary">₹{item.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ── Shop Profile ──────────────────────────────────────────────────
export function ShopProfilePage() {
  const [form, setForm] = useState({
    shopName: 'Green Valley Store', ownerName: 'Ramesh Patil', email: 'green@valley.com',
    phone: '+91 98765 43210', address: 'Shop 12, Nashik Road, Nashik - 422001',
    category: 'General Grocery', openTime: '08:00', closeTime: '21:00',
    deliveryAvailable: true, description: 'Fresh local grocery store serving Nashik since 2010.'
  })
  const [saved, setSaved] = useState(false)

  const handleChange = e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm({ ...form, [e.target.name]: val })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">Shop Profile</h1>

        {saved && <div className="bg-mint border border-softgreen text-primary px-4 py-3 rounded-xl text-sm mb-4">✅ Shop profile updated successfully!</div>}

        <div className="bg-white rounded-3xl shadow-sm p-8">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 bg-mint rounded-full flex items-center justify-center text-4xl">🏪</div>
            <div>
              <h2 className="text-xl font-bold text-textdark">{form.shopName}</h2>
              <p className="text-textsec text-sm">{form.category}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'shopName', label: 'Shop Name' },
                { name: 'ownerName', label: 'Owner Name' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'phone', label: 'Phone Number' },
                { name: 'openTime', label: 'Opening Time', type: 'time' },
                { name: 'closeTime', label: 'Closing Time', type: 'time' },
              ].map(field => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-textdark mb-1">{field.label}</label>
                  <input type={field.type || 'text'} name={field.name} value={form[field.name]} onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-textdark mb-1">Shop Address</label>
              <input name="address" value={form.address} onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>

            <div>
              <label className="block text-sm font-medium text-textdark mb-1">Shop Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary resize-none" />
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" name="deliveryAvailable" checked={form.deliveryAvailable} onChange={handleChange} className="accent-primary w-4 h-4" />
              <span className="text-sm font-medium text-textdark">Delivery Available</span>
            </label>

            <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-textdark transition">
              Save Shop Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}