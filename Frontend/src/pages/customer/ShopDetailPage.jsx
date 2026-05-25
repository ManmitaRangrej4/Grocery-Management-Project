import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { allProducts } from '../../data/products'

// Shop information data
const shopInfo = {
  'Green Valley Store': {
    name: 'Green Valley Store',
    area: 'Nashik Road',
    rating: 4.5,
    totalProducts: 120,
    icon: '🏪',
    timings: '8:00 AM - 9:00 PM',
    phone: '+91 98765 43210',
    about: 'Green Valley Store is your trusted local grocery shop on Nashik Road. We offer fresh vegetables, grains, and daily essentials sourced directly from local farmers.',
  },
  'Daily Fresh': {
    name: 'Daily Fresh',
    area: 'College Road',
    rating: 4.8,
    totalProducts: 85,
    icon: '🛒',
    timings: '7:00 AM - 10:00 PM',
    phone: '+91 91234 56789',
    about: 'Daily Fresh specializes in dairy products, fresh juices, and organic items. We deliver freshness every single day to your doorstep.',
  },
  'Organic Farm Fresh': {
    name: 'Organic Farm Fresh',
    area: 'Gangapur Road',
    rating: 4.6,
    totalProducts: 95,
    icon: '🌿',
    timings: '6:00 AM - 8:00 PM',
    phone: '+91 99887 76655',
    about: 'Organic Farm Fresh brings you 100% organically grown vegetables and fruits straight from our partner farms. No chemicals, no preservatives.',
  },
  'Bakers Corner': {
    name: 'Bakers Corner',
    area: 'MG Road',
    rating: 4.3,
    totalProducts: 60,
    icon: '🍞',
    timings: '7:00 AM - 9:00 PM',
    phone: '+91 97654 32109',
    about: 'Bakers Corner is your go-to place for fresh breads, snacks, and bakery items baked fresh every morning.',
  },
  'Fruit Paradise': {
    name: 'Fruit Paradise',
    area: 'Sharanpur Road',
    rating: 4.6,
    totalProducts: 75,
    icon: '🍎',
    timings: '8:00 AM - 8:00 PM',
    phone: '+91 96543 21098',
    about: 'Fruit Paradise offers the widest variety of fresh seasonal fruits sourced from the best farms across India.',
  },
}

const categories = ['All', 'Vegetables', 'Fruits', 'Dairy', 'Bakery', 'Snacks', 'Beverages', 'Grains']

function ShopDetailPage() {
  const { shopName } = useParams()
  const { addToCart } = useCart()
  const decodedShop = decodeURIComponent(shopName)
  const shop = shopInfo[decodedShop] || {
    name: decodedShop, area: 'Nashik', rating: 4.5,
    totalProducts: 50, icon: '🏪', timings: '9AM - 9PM',
    phone: '+91 99999 99999', about: 'Your trusted local grocery store.',
  }

  const [selectedCategory, setSelectedCategory] = useState('All')

  // Products from this shop only (max 15)
  const shopProducts = allProducts
    .filter(p => p.shopName === decodedShop)
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .slice(0, 15)

  // Similar products from OTHER shops
  const similarProducts = allProducts
    .filter(p => p.shopName !== decodedShop)
    .slice(0, 8)

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Shop Header */}
      <div className="bg-gradient-to-r from-primary to-textdark py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <Link to="/" className="text-softgreen text-sm hover:underline mb-4 block">← Back to Home</Link>
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-5xl shadow-md flex-shrink-0">
              {shop.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{shop.name}</h1>
              <p className="text-softgreen mt-1">📍 {shop.area}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-white text-sm">⭐ {shop.rating}</span>
                <span className="text-softgreen text-sm">📦 {shop.totalProducts} products</span>
                <span className="text-softgreen text-sm">🕐 {shop.timings}</span>
                <span className="text-softgreen text-sm">📞 {shop.phone}</span>
              </div>
              <p className="text-softgreen text-sm mt-2 max-w-xl">{shop.about}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Category Filter Tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={"px-4 py-2 rounded-full text-sm font-medium transition " +
                (selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-white text-textsec hover:bg-mint border border-gray-200')}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Shop Products */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-textdark">
            Products from {shop.name}
          </h2>
          <span className="text-textsec text-sm">{shopProducts.length} products found</span>
        </div>

        {shopProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm mb-10">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-textdark font-semibold">No products found in this category</p>
            <p className="text-textsec text-sm mt-1">Try selecting a different category</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-4 bg-primary text-white px-6 py-2 rounded-full text-sm hover:bg-textdark transition"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            {shopProducts.map(product => (
              <div key={product._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">
                <Link to={"/customer/products/" + product._id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                    onError={e => { e.target.src = 'https://placehold.co/300x200?text=' + encodeURIComponent(product.name) }}
                  />
                </Link>
                <div className="p-3">
                  <p className="text-xs text-textsec">{product.category}</p>
                  <Link to={"/customer/products/" + product._id}>
                    <h3 className="font-semibold text-textdark text-sm mt-1 line-clamp-2 hover:text-primary transition">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-textsec mt-1">⭐ {product.rating}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-primary font-bold">₹{product.price}</span>
                    {product.stock > 0 ? (
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-accent text-white px-2 py-1 rounded-full text-xs hover:bg-orange-600 transition"
                      >
                        + Add
                      </button>
                    ) : (
                      <span className="text-red-500 text-xs">Out of Stock</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Divider */}
        <div className="border-t border-gray-200 mb-10" />

        {/* Similar Products from Other Shops */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-textdark">🛍️ Similar Products from Other Shops</h2>
          <p className="text-textsec text-sm mt-1">Explore more options from other local stores</p>
        </div>

        {similarProducts.length === 0 ? (
          <div className="text-center py-10 text-textsec">No similar products found</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {similarProducts.map(product => (
              <div key={product._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">
                <Link to={"/customer/products/" + product._id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                    onError={e => { e.target.src = 'https://placehold.co/300x200?text=' + encodeURIComponent(product.name) }}
                  />
                </Link>
                <div className="p-3">
                  <p className="text-xs text-textsec">🏪 {product.shopName}</p>
                  <Link to={"/customer/products/" + product._id}>
                    <h3 className="font-semibold text-textdark text-sm mt-1 line-clamp-2 hover:text-primary transition">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-textsec mt-1">⭐ {product.rating}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-primary font-bold">₹{product.price}</span>
                    {product.stock > 0 ? (
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-accent text-white px-2 py-1 rounded-full text-xs hover:bg-orange-600 transition"
                      >
                        + Add
                      </button>
                    ) : (
                      <span className="text-red-500 text-xs">Out of Stock</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default ShopDetailPage