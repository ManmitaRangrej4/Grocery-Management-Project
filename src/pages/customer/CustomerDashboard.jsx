import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const recentOrders = [
  { id: 'ORD001', date: '2026-05-01', items: 3, total: 245, status: 'Delivered' },
  { id: 'ORD002', date: '2026-05-04', items: 5, total: 430, status: 'On the Way' },
]

const recommendations = [
  { _id: 'r1', name: 'Fresh Carrots 1kg', price: 35, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=200&h=150&fit=crop', shopName: 'Green Valley' },
  { _id: 'r2', name: 'Paneer 200g', price: 85, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=150&fit=crop', shopName: 'Daily Fresh' },
  { _id: 'r3', name: 'Banana Dozen', price: 50, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200&h=150&fit=crop', shopName: 'Fruit Paradise' },
  { _id: 'r4', name: 'Curd 500ml', price: 45, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=150&fit=crop', shopName: 'Daily Fresh' },
]

function CustomerDashboard() {
  const { user, isFirstLogin, setFirstLogin } = useAuth()
  const [showFirstWelcome, setShowFirstWelcome] = useState(isFirstLogin)

  useEffect(() => {
    if (isFirstLogin) {
      setFirstLogin(false)
    }
  }, [isFirstLogin, setFirstLogin])

  const welcomeLabel = showFirstWelcome ? 'Welcome' : 'Welcome back'
  const displayName = user?.name && user.name.trim() ? user.name : 'Customer'

  const statusColor = (s) => {
    if (s === 'Delivered') return 'bg-green-100 text-green-700'
    if (s === 'On the Way') return 'bg-blue-100 text-blue-700'
    return 'bg-yellow-100 text-yellow-700'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Welcome */}
        <div className="bg-gradient-to-r from-primary to-textdark rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-2xl font-bold">👋 {welcomeLabel}, {displayName}!</h1>
          <p className="text-softgreen mt-1">Ready to shop fresh groceries today?</p>
          <Link to="/customer/products" className="inline-block mt-4 bg-accent text-white px-6 py-2 rounded-full font-medium hover:bg-orange-600 transition">
            Browse Products →
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Orders', value: '12', icon: '📦' },
            { label: 'Delivered', value: '10', icon: '✅' },
            { label: 'Pending', value: '2', icon: '⏳' },
            { label: 'Saved Amount', value: '₹340', icon: '💰' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-xl font-bold text-textdark">{stat.value}</div>
              <div className="text-textsec text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Recent Orders */}
          <div className="md:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-textdark">Recent Orders</h2>
              <Link to="/customer/orders" className="text-primary text-sm hover:underline">View All →</Link>
            </div>
            <div className="space-y-3">
              {recentOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-textdark">#{order.id}</p>
                    <p className="text-textsec text-sm">{order.items} items • {order.date}</p>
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
            <h2 className="text-lg font-bold text-textdark mb-4">Quick Links</h2>
            <div className="space-y-3">
              {[
                { label: '🛒 My Cart', to: '/customer/cart' },
                { label: '📦 My Orders', to: '/customer/orders' },
                { label: '👤 My Profile', to: '/customer/profile' },
                { label: '🏪 Browse Shops', to: '/customer/products' },
              ].map((link, i) => (
                <Link key={i} to={link.to}
                  className="block bg-white rounded-2xl p-4 shadow-sm text-textdark font-medium hover:bg-mint hover:text-primary transition">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-10">
          <h2 className="text-lg font-bold text-textdark mb-4">Recommended for You</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommendations.map(product => (
              <div key={product._id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition">
                <img src={product.image} alt={product.name} className="w-full h-32 object-cover" />
                <div className="p-3">
                  <p className="text-xs text-textsec">🏪 {product.shopName}</p>
                  <h3 className="font-semibold text-textdark text-sm mt-1">{product.name}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-primary font-bold">₹{product.price}</span>
                    <button className="bg-accent text-white px-2 py-1 rounded-full text-xs hover:bg-orange-600 transition">+ Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default CustomerDashboard
