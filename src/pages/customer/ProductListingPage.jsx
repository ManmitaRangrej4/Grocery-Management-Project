import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'
import { allProducts } from '../../data/products'

const categories = ['All', 'Vegetables', 'Fruits', 'Dairy', 'Bakery', 'Snacks', 'Beverages', 'Grains']

function ProductListingPage() {
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('default')
  const [search, setSearch] = useState('')
  const [maxPrice, setMaxPrice] = useState(500)

  let filtered = allProducts
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => p.price <= maxPrice)

  if (sortBy === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sortBy === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating)

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-textdark mb-6">All Products</h1>
        <div className="flex flex-col md:flex-row gap-6">

          {/* Sidebar Filters */}
          <div className="md:w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl p-5 shadow-sm sticky top-24">
              <h3 className="font-bold text-textdark mb-4">Filters</h3>
              <div className="mb-5">
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary" />
              </div>
              <div className="mb-5">
                <p className="text-sm font-medium text-textdark mb-3">Category</p>
                {categories.map(cat => (
                  <button key={cat} onClick={() => setSelectedCategory(cat)}
                    className={"block w-full text-left px-3 py-2 rounded-xl text-sm mb-1 transition " + (selectedCategory === cat ? 'bg-mint text-primary font-medium' : 'text-textsec hover:bg-gray-50')}>
                    {cat}
                  </button>
                ))}
              </div>
              <div className="mb-5">
                <p className="text-sm font-medium text-textdark mb-2">Max Price: ₹{maxPrice}</p>
                <input type="range" min="20" max="500" value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-textdark mb-2">Sort By</p>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary">
                  <option value="default">Default</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Best Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <p className="text-textsec text-sm mb-4">{filtered.length} products found</p>
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-textsec">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-lg font-medium">No products found</p>
                <p className="text-sm">Try changing your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtered.map(product => (
                  <div key={product._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">
                    <div onClick={() => navigate('/customer/products/' + product._id)} className="cursor-pointer">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-36 object-cover"
                        onError={e => { e.target.src = 'https://placehold.co/300x200?text=' + encodeURIComponent(product.name) }}
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-xs text-textsec">🏪 {product.shopName}</p>
                      <p onClick={() => navigate('/customer/products/' + product._id)}
                        className="font-semibold text-textdark text-sm mt-1 line-clamp-2 cursor-pointer hover:text-primary transition">
                        {product.name}
                      </p>
                      <p className="text-xs text-textsec mt-1">⭐ {product.rating}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-primary font-bold">₹{product.price}</span>
                        {product.stock > 0 ? (
                          <button onClick={() => addToCart(product)}
                            className="bg-accent text-white px-2 py-1 rounded-full text-xs hover:bg-orange-600 transition">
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
      </div>
    </div>
  )
}

export default ProductListingPage