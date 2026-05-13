import { Link } from 'react-router-dom'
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

function VendorDashboard() {
  const { user } = useAuth()

  const statusColor = (s) => {
    if (s === 'New') return 'bg-blue-100 text-blue-700'
    if (s === 'Accepted') return 'bg-yellow-100 text-yellow-700'
    if (s === 'Completed') return 'bg-green-100 text-green-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-textdark rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-2xl font-bold">🏪 Welcome, {user?.name || 'Shop Owner'}!</h1>
          <p className="text-softgreen mt-1">Manage your shop, products and orders from here.</p>
          <div className="flex gap-3 mt-5">
            <Link to="/vendor/products/add" className="bg-accent text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-orange-600 transition">
              + Add Product
            </Link>
            <Link to="/vendor/orders" className="bg-white/20 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition">
              View Orders
            </Link>
          </div>
        </div>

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Recent Orders */}
          <div className="md:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-textdark">Recent Orders</h2>
              <Link to="/vendor/orders" className="text-primary text-sm hover:underline">View All →</Link>
            </div>
            <div className="space-y-3">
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
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-bold text-textdark mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {[
                { label: '📦 Manage Products', to: '/vendor/products' },
                { label: '📊 Inventory', to: '/vendor/inventory' },
                { label: '🛒 Orders', to: '/vendor/orders' },
                { label: '📈 Sales Report', to: '/vendor/sales' },
                { label: '🏪 Shop Profile', to: '/vendor/shop-profile' },
              ].map((link, i) => (
                <Link key={i} to={link.to}
                  className="block bg-white rounded-2xl p-4 shadow-sm text-textdark font-medium hover:bg-mint hover:text-primary transition">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-2xl p-6">
          <h3 className="font-bold text-red-700 mb-3">⚠️ Low Stock Alerts</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {['Fresh Tomatoes', 'Organic Milk', 'Paneer 200g', 'Wheat Bread', 'Mango Juice'].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-3 text-sm text-center">
                <p className="font-medium text-textdark">{item}</p>
                <p className="text-red-500 text-xs mt-1">Only {i + 2} left</p>
              </div>
            ))}
          </div>
          <Link to="/vendor/inventory" className="inline-block mt-4 text-red-600 text-sm font-medium hover:underline">
            Update Inventory →
          </Link>
        </div>

      </div>
    </div>
  )
}

export default VendorDashboard
