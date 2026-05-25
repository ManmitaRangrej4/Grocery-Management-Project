import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const stats = [
  { label: 'Total Products', value: '48', icon: '📦', color: 'bg-mint' },
  { label: 'Total Orders', value: '124', icon: '🛒', color: 'bg-blue-50' },
  { label: 'Revenue', value: '₹28,450', icon: '💰', color: 'bg-yellow-50' },
  { label: 'Low Stock', value: '5', icon: '⚠️', color: 'bg-red-50' },
]

const recentOrders = [
  { id: 'ORD101', customer: 'Priya Sharma', items: 3, total: 195, status: 'New' },
  { id: 'ORD102', customer: 'Rahul Mehta', items: 2, total: 110, status: 'Accepted' },
  { id: 'ORD103', customer: 'Anjali Patil', items: 5, total: 420, status: 'Completed' },
  { id: 'ORD104', customer: 'Sanjay Kumar', items: 1, total: 65, status: 'Cancelled' },
]

const quickTabs = [
  { label: 'Dashboard', icon: '🏠', key: 'dashboard' },
  { label: 'Products', icon: '📦', key: 'products' },
  { label: 'Inventory', icon: '📊', key: 'inventory' },
  { label: 'Orders', icon: '🛒', key: 'orders' },
  { label: 'Sales Report', icon: '📈', key: 'sales' },
  { label: 'Shop Profile', icon: '🏪', key: 'profile' },
]

// ── Tab Content Components ────────────────────────────────────────

function DashboardTab({ user, statusColor }) {
  const displayName = user?.name && user.name.trim() ? user.name : 'Shop Owner'
  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className={`${stat.color} rounded-2xl p-5 shadow-sm`}>
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-textdark">{stat.value}</div>
            <div className="text-textsec text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-lg font-bold text-textdark">Recent Orders</h2>
      </div>
      <div className="space-y-3 mb-8">
        {recentOrders.map(order => (
          <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="font-semibold text-textdark">#{order.id}</p>
              <p className="text-textsec text-sm">👤 {order.customer} • {order.items} items</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-textdark">₹{order.total}</p>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Low Stock Alert */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <h3 className="font-bold text-red-700 mb-3">⚠️ Low Stock Alerts</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {['Fresh Tomatoes', 'Organic Milk', 'Paneer 200g', 'Wheat Bread', 'Mango Juice'].map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-3 text-sm text-center">
              <p className="font-medium text-textdark">{item}</p>
              <p className="text-red-500 text-xs mt-1">Only {i + 2} left</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductsTab() {
  const [showAdd, setShowAdd] = useState(false)
  const [products, setProducts] = useState([
    { id: 'P1', name: 'Fresh Tomatoes 1kg', category: 'Vegetables', price: 30, stock: 10, available: true },
    { id: 'P2', name: 'Organic Milk 1L', category: 'Dairy', price: 65, stock: 5, available: true },
    { id: 'P3', name: 'Whole Wheat Bread', category: 'Bakery', price: 45, stock: 8, available: true },
  ])
  const [form, setForm] = useState({ name: '', category: 'Vegetables', price: '', stock: '', available: true })
  const [imagePreview, setImagePreview] = useState(null)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => setImagePreview(reader.result)
    reader.readAsDataURL(file)
  }

  const handleAdd = (e) => {
    e.preventDefault()
    setProducts([...products, { ...form, id: 'P' + Date.now() }])
    setForm({ name: '', category: 'Vegetables', price: '', stock: '', available: true })
    setImagePreview(null)
    setShowAdd(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-textdark">Product Management</h2>
        <button onClick={() => setShowAdd(!showAdd)}
          className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-textdark transition">
          {showAdd ? '✕ Cancel' : '+ Add Product'}
        </button>
      </div>

      {showAdd && (
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-textdark mb-1">Product Name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
                placeholder="e.g. Fresh Tomatoes 1kg"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-textdark mb-1">Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary">
                {['Vegetables', 'Fruits', 'Dairy', 'Bakery', 'Snacks', 'Beverages', 'Grains', 'Meat'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-textdark mb-1">Price (₹)</label>
              <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required placeholder="0"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-textdark mb-1">Stock Quantity</label>
              <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required placeholder="0"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })} className="accent-primary w-4 h-4" />
              <label className="text-sm font-medium text-textdark">Available for Sale</label>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-textdark mb-2">Product Image</label>
              <div className="flex items-start gap-5">
                <label className="flex flex-col items-center justify-center w-36 h-36 border-2 border-dashed border-softgreen rounded-2xl cursor-pointer hover:bg-mint transition bg-gray-50 flex-shrink-0">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    <div className="text-center">
                      <div className="text-3xl mb-1">📷</div>
                      <p className="text-xs text-textsec">Click to Upload</p>
                    </div>
                  )}
                </label>
                <div className="text-xs text-textsec space-y-1 pt-2">
                  <p>✅ Use a clear, well-lit photo</p>
                  <p>✅ Show the actual product</p>
                  <p>✅ Recommended: square image</p>
                  <p>✅ Max size: 5MB</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-textdark transition">
                Add Product
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-mint">
            <tr>
              {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                <th key={h} className="text-left px-5 py-4 text-sm font-semibold text-textdark">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} className={`border-t border-gray-50 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                <td className="px-5 py-4 font-medium text-textdark text-sm">{p.name}</td>
                <td className="px-5 py-4 text-textsec text-sm">{p.category}</td>
                <td className="px-5 py-4 font-semibold text-primary">₹{p.price}</td>
                <td className="px-5 py-4 text-sm font-medium text-textdark">{p.stock}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${p.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {p.available ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button onClick={() => setProducts(products.filter(x => x.id !== p.id))}
                    className="text-red-500 hover:underline text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function InventoryTab() {
  const [products, setProducts] = useState([
    { id: 'P1', name: 'Fresh Tomatoes 1kg', category: 'Vegetables', stock: 10, available: true },
    { id: 'P2', name: 'Organic Milk 1L', category: 'Dairy', stock: 5, available: true },
    { id: 'P3', name: 'Whole Wheat Bread', category: 'Bakery', stock: 8, available: true },
    { id: 'P4', name: 'Fresh Apples 1kg', category: 'Fruits', stock: 2, available: false },
  ])

  const updateStock = (id, val) => setProducts(products.map(p => p.id === id ? { ...p, stock: Math.max(0, val) } : p))
  const toggleAvail = (id) => setProducts(products.map(p => p.id === id ? { ...p, available: !p.available } : p))

  return (
    <div>
      <h2 className="text-lg font-bold text-textdark mb-6">Inventory Management</h2>
      {products.some(p => p.stock <= 3) && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
          <p className="text-red-700 font-medium text-sm">⚠️ {products.filter(p => p.stock <= 3).length} products are running low on stock!</p>
        </div>
      )}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-mint">
            <tr>
              {['Product', 'Category', 'Stock', 'Update Stock', 'Availability'].map(h => (
                <th key={h} className="text-left px-5 py-4 text-sm font-semibold text-textdark">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} className={`border-t border-gray-50 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                <td className="px-5 py-4 font-medium text-textdark text-sm">{p.name}</td>
                <td className="px-5 py-4 text-textsec text-sm">{p.category}</td>
                <td className="px-5 py-4">
                  <span className={`font-bold text-lg ${p.stock <= 3 ? 'text-red-500' : p.stock <= 10 ? 'text-yellow-500' : 'text-green-600'}`}>
                    {p.stock}{p.stock <= 3 && <span className="ml-1 text-xs">Low!</span>}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateStock(p.id, p.stock - 1)} className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 font-bold text-textdark">−</button>
                    <input type="number" value={p.stock} onChange={e => updateStock(p.id, parseInt(e.target.value) || 0)}
                      className="w-16 text-center border border-gray-200 rounded-lg px-2 py-1 text-sm outline-none focus:border-primary" />
                    <button onClick={() => updateStock(p.id, p.stock + 1)} className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 font-bold text-textdark">+</button>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <button onClick={() => toggleAvail(p.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition ${p.available ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
                    {p.available ? '✅ Available' : '❌ Unavailable'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function OrdersTab() {
  const [orders, setOrders] = useState([
    { id: 'ORD101', customer: 'Priya Sharma', phone: '9876543210', items: ['Fresh Tomatoes', 'Spinach'], total: 195, status: 'New', date: '2026-05-06', address: 'Nashik Road' },
    { id: 'ORD102', customer: 'Rahul Mehta', phone: '9823456789', items: ['Milk', 'Paneer'], total: 150, status: 'Accepted', date: '2026-05-05', address: 'College Road' },
    { id: 'ORD103', customer: 'Anjali Patil', phone: '9012345678', items: ['Apples', 'Bananas'], total: 420, status: 'Completed', date: '2026-05-04', address: 'Gangapur Road' },
    { id: 'ORD104', customer: 'Sanjay Kumar', phone: '9765432100', items: ['Bread'], total: 45, status: 'Cancelled', date: '2026-05-03', address: 'Trimbak Road' },
  ])
  const [activeTab, setActiveTab] = useState('All')
  const tabs = ['All', 'New', 'Accepted', 'Completed', 'Cancelled']

  const updateStatus = (id, status) => setOrders(orders.map(o => o.id === id ? { ...o, status } : o))
  const filtered = activeTab === 'All' ? orders : orders.filter(o => o.status === activeTab)

  const statusColor = (s) => {
    if (s === 'New') return 'bg-blue-100 text-blue-700'
    if (s === 'Accepted') return 'bg-yellow-100 text-yellow-700'
    if (s === 'Completed') return 'bg-green-100 text-green-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-textdark mb-4">Order Management</h2>
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={"px-4 py-2 rounded-full text-sm font-medium transition " + (activeTab === tab ? 'bg-primary text-white' : 'bg-white text-textsec hover:bg-mint')}>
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
                <p className="text-textsec text-sm">📍 {order.address} • 📅 {order.date}</p>
                <p className="text-textsec text-sm mt-1">Items: {order.items.join(', ')}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary text-lg">₹{order.total}</p>
                {order.status === 'New' && (
                  <div className="flex gap-2 mt-2 justify-end">
                    <button onClick={() => updateStatus(order.id, 'Accepted')} className="bg-green-500 text-white px-4 py-1 rounded-full text-sm hover:bg-green-600 transition">Accept</button>
                    <button onClick={() => updateStatus(order.id, 'Cancelled')} className="bg-red-500 text-white px-4 py-1 rounded-full text-sm hover:bg-red-600 transition">Reject</button>
                  </div>
                )}
                {order.status === 'Accepted' && (
                  <button onClick={() => updateStatus(order.id, 'Completed')} className="mt-2 bg-primary text-white px-4 py-1 rounded-full text-sm hover:bg-textdark transition">Mark Ready</button>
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
  )
}

function SalesTab() {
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
    <div>
      <h2 className="text-lg font-bold text-textdark mb-6">Sales & Reports</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Today's Revenue", value: '₹2,200', icon: '💰', change: '+12%' },
          { label: 'Orders Today', value: '18', icon: '🛒', change: '+5%' },
          { label: 'Monthly Revenue', value: '₹28,450', icon: '📈', change: '+8%' },
          { label: 'Products Sold', value: '342', icon: '📦', change: '+15%' },
        ].map((card, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-2xl mb-2">{card.icon}</div>
            <div className="text-xl font-bold text-textdark">{card.value}</div>
            <div className="text-textsec text-sm">{card.label}</div>
            <div className="text-green-600 text-xs mt-1 font-medium">{card.change} this week</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h3 className="font-bold text-textdark mb-6">Revenue This Week</h3>
        <div className="flex items-end gap-3 h-48">
          {dailySales.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs text-textsec">₹{d.revenue}</span>
              <div className="w-full bg-primary rounded-t-lg" style={{ height: `${(d.revenue / maxRevenue) * 160}px` }} />
              <span className="text-xs text-textsec">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-textdark">Best Selling Products</h3>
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
  )
}

function ShopProfileTab() {
  const [form, setForm] = useState({
    shopName: 'Green Valley Store', ownerName: 'Ramesh Patil',
    email: 'green@valley.com', phone: '+91 98765 43210',
    address: 'Shop 12, Nashik Road, Nashik - 422001',
    openTime: '08:00', closeTime: '21:00',
    deliveryAvailable: true,
    description: 'Fresh local grocery store serving Nashik since 2010.'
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
    <div>
      <h2 className="text-lg font-bold text-textdark mb-6">Shop Profile</h2>
      {saved && <div className="bg-mint border border-softgreen text-primary px-4 py-3 rounded-xl text-sm mb-4">✅ Shop profile updated successfully!</div>}
      <div className="bg-white rounded-3xl shadow-sm p-8">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-20 h-20 bg-mint rounded-full flex items-center justify-center text-4xl">🏪</div>
          <div>
            <h3 className="text-xl font-bold text-textdark">{form.shopName}</h3>
            <p className="text-textsec text-sm">{form.address}</p>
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
  )
}

// ── Main Vendor Dashboard ─────────────────────────────────────────
function VendorDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')
  const displayName = user?.name && user.name.trim() ? user.name : 'Shop Owner'

  const statusColor = (s) => {
    if (s === 'New') return 'bg-blue-100 text-blue-700'
    if (s === 'Accepted') return 'bg-yellow-100 text-yellow-700'
    if (s === 'Completed') return 'bg-green-100 text-green-700'
    return 'bg-red-100 text-red-700'
  }

  const renderTab = () => {
    if (activeTab === 'dashboard') return <DashboardTab user={user} statusColor={statusColor} />
    if (activeTab === 'products') return <ProductsTab />
    if (activeTab === 'inventory') return <InventoryTab />
    if (activeTab === 'orders') return <OrdersTab />
    if (activeTab === 'sales') return <SalesTab />
    if (activeTab === 'profile') return <ShopProfileTab />
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-textdark px-4 pt-8 pb-0">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-white">🏪 Welcome, {displayName}!</h1>
          <p className="text-softgreen mt-1 mb-6">Manage your shop, products and orders from here.</p>

          {/* Horizontal Tabs */}
          <div className="flex gap-1 overflow-x-auto pb-0 scrollbar-hide">
            {quickTabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={"flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-medium transition whitespace-nowrap " +
                  (activeTab === tab.key
                    ? 'bg-gray-50 text-primary'
                    : 'text-softgreen hover:bg-white/10')}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {renderTab()}
      </div>

    </div>
  )
}

export default VendorDashboard