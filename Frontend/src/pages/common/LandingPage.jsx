import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

// ── Tab Section Component ─────────────────────────────────────────
function TabSection({ categories, featuredShops }) {
  const [activeTab, setActiveTab] = useState('categories')

  return (
    <div>
      {/* Tab Buttons */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-6 py-2 rounded-full font-semibold text-sm transition ${activeTab === 'categories' ? 'bg-primary text-white' : 'bg-mint text-textdark hover:bg-softgreen'}`}
        >
          🛍️ Shop by Category
        </button>
        <button
          onClick={() => setActiveTab('shops')}
          className={`px-6 py-2 rounded-full font-semibold text-sm transition ${activeTab === 'shops' ? 'bg-primary text-white' : 'bg-mint text-textdark hover:bg-softgreen'}`}
        >
          🏪 Local Shops Near You
        </button>
      </div>

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={i}
              to={`/customer/products?category=${cat.name}`}
              className="flex flex-col items-center gap-2 p-4 bg-mint rounded-2xl hover:bg-softgreen hover:scale-105 transition-all cursor-pointer"
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-xs font-medium text-textdark text-center">{cat.name}</span>
            </Link>
          ))}
        </div>
      )}

      {/* Local Shops Tab */}
      {activeTab === 'shops' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredShops.map(shop => (
            <div key={shop.id} className="bg-mint rounded-2xl p-6 hover:shadow-md transition border border-softgreen/40">
              <div className="text-5xl mb-4">{shop.image}</div>
              <h3 className="font-bold text-textdark text-lg">{shop.name}</h3>
              <p className="text-textsec text-sm">📍 {shop.area}</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="text-sm">⭐ {shop.rating}</span>
                <span className="text-sm text-textsec">{shop.products} products</span>
              </div>
              <Link to={"/shop/" + encodeURIComponent(shop.name)}
                className="mt-4 block text-center bg-primary text-white py-2 rounded-full text-sm font-medium hover:bg-textdark transition">
                Shop Now
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const categories = [
  { name: 'Vegetables', icon: '🥦' },
  { name: 'Fruits', icon: '🍎' },
  { name: 'Dairy', icon: '🥛' },
  { name: 'Bakery', icon: '🍞' },
  { name: 'Snacks', icon: '🍿' },
  { name: 'Beverages', icon: '🧃' },
  { name: 'Meat', icon: '🥩' },
  { name: 'Grains', icon: '🌾' },
]

const featuredProducts = [
  { _id: '1', name: 'Fresh Tomatoes', price: 30, category: 'Vegetables', shopName: 'Green Valley Store', image: 'https://images.unsplash.com/photo-1546094096-0df4bcabd337?w=300&h=200&fit=crop', stock: 10 },
  { _id: '2', name: 'Organic Milk 1L', price: 65, category: 'Dairy', shopName: 'Daily Fresh', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=200&fit=crop', stock: 5 },
  { _id: '3', name: 'Whole Wheat Bread', price: 45, category: 'Bakery', shopName: 'Bakers Corner', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=200&fit=crop', stock: 8 },
  { _id: '4', name: 'Fresh Apples 1kg', price: 120, category: 'Fruits', shopName: 'Fruit Paradise', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=200&fit=crop', stock: 15 },
  { _id: '5', name: 'Basmati Rice 5kg', price: 350, category: 'Grains', shopName: 'Green Valley Store', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', stock: 20 },
  { _id: '6', name: 'Fresh Spinach', price: 25, category: 'Vegetables', shopName: 'Organic Farm Fresh', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=200&fit=crop', stock: 12 },
]

const featuredShops = [
  { id: '1', name: 'Green Valley Store', area: 'Nashik Road', rating: 4.5, products: 120, image: '🏪' },
  { id: '2', name: 'Daily Fresh', area: 'College Road', rating: 4.8, products: 85, image: '🛒' },
  { id: '3', name: 'Organic Farm Fresh', area: 'Gangapur Road', rating: 4.6, products: 95, image: '🌿' },
]

function LandingPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/customer/products?search=${search}`)
  }

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-mint via-softgreen to-mint py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <span className="bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
              🌿 Fresh & Local
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-textdark mt-4 leading-tight">
              Your Local Groceries,<br />
              <span className="text-primary">Delivered Fresh!</span>
            </h1>
            <p className="text-textsec mt-4 text-lg max-w-md">
              Shop from multiple local grocery stores in one place. Fresh products, best prices, fast delivery.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex items-center bg-white rounded-full shadow-md px-4 py-3 mt-8 max-w-lg">
              <span className="text-xl mr-2">🔍</span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search for vegetables, fruits, dairy..."
                className="flex-1 outline-none text-textdark text-sm"
              />
              <button type="submit" className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-textdark transition">
                Search
              </button>
            </form>

            <div className="flex gap-4 mt-6 justify-center md:justify-start">
              <Link to="/register" className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-textdark transition">
                Get Started
              </Link>
              <Link to="/customer/products" className="border-2 border-primary text-primary px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition">
                Browse Products
              </Link>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="text-9xl animate-bounce">🛒</div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Local Shops', value: '50+' },
            { label: 'Products', value: '2000+' },
            { label: 'Happy Customers', value: '10K+' },
            { label: 'Cities', value: '5+' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-softgreen text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories + Local Shops Tabs Section */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Tab Switcher */}
          <TabSection featuredShops={featuredShops} categories={categories} />

        </div>
      </section>

      {/* Featured Products */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-textdark">Featured Products</h2>
              <p className="text-textsec">Handpicked fresh items from local shops</p>
            </div>
            <Link to="/customer/products" className="text-primary font-medium hover:underline text-sm">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredProducts.map(product => (
              <div key={product._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-softgreen/30">
                <img src={product.image} alt={product.name} className="w-full h-32 object-cover" />
                <div className="p-3">
                  <p className="text-xs text-textsec">🏪 {product.shopName}</p>
                  <h3 className="font-semibold text-textdark text-xs mt-1 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-primary font-bold text-sm">₹{product.price}</span>
                    <Link to="/login" className="bg-accent text-white px-2 py-1 rounded-full text-xs hover:bg-orange-600 transition">+ Add</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers Banner */}
      <section className="py-14 px-4 bg-gradient-to-r from-accent to-orange-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold text-white">🎉 Special Offers Today!</h2>
            <p className="text-white/90 mt-2">Get up to 30% off on fresh vegetables and fruits. Limited time offer!</p>
          </div>
          <Link to="/register" className="bg-white text-accent font-bold px-8 py-3 rounded-full hover:bg-mint transition whitespace-nowrap">
            Claim Offer
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-textdark mb-2">How It Works</h2>
          <p className="text-textsec mb-10">Simple steps to get fresh groceries at your door</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', icon: '📱', title: 'Browse Shops', desc: 'Explore local grocery shops and their products' },
              { step: '2', icon: '🛒', title: 'Add to Cart', desc: 'Select fresh products and add them to your cart' },
              { step: '3', icon: '💳', title: 'Place Order', desc: 'Checkout securely with your preferred payment' },
              { step: '4', icon: '🚚', title: 'Get Delivery', desc: 'Receive fresh groceries at your doorstep' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-mint rounded-full flex items-center justify-center text-3xl mb-4 relative">
                  {item.icon}
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-semibold text-textdark mb-2">{item.title}</h3>
                <p className="text-textsec text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join as Vendor CTA */}
      <section className="py-14 px-4 bg-mint">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-textdark">Are you a Shop Owner? 🏪</h2>
            <p className="text-textsec mt-2">Join LocalBasket and grow your grocery business online. Manage products, orders, and inventory easily.</p>
          </div>
          <Link to="/register" className="bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-textdark transition whitespace-nowrap">
            Register Your Shop
          </Link>
        </div>
      </section>

    </div>
  )
}

export default LandingPage