import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { Link } from 'react-router-dom'

const allProducts = [
  { _id: '1', name: 'Fresh Tomatoes 1kg', price: 30, category: 'Vegetables', shopName: 'Green Valley Store', image: 'https://images.unsplash.com/photo-1546094096-0df4bcabd337?w=300&h=200&fit=crop', stock: 10, rating: 4.5 },
  { _id: '2', name: 'Organic Milk 1L', price: 65, category: 'Dairy', shopName: 'Daily Fresh', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=200&fit=crop', stock: 5, rating: 4.8 },
  { _id: '3', name: 'Whole Wheat Bread', price: 45, category: 'Bakery', shopName: 'Bakers Corner', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=200&fit=crop', stock: 8, rating: 4.3 },
  { _id: '4', name: 'Fresh Apples 1kg', price: 120, category: 'Fruits', shopName: 'Fruit Paradise', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=200&fit=crop', stock: 15, rating: 4.6 },
  { _id: '5', name: 'Basmati Rice 5kg', price: 350, category: 'Grains', shopName: 'Green Valley Store', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop', stock: 20, rating: 4.7 },
  { _id: '6', name: 'Fresh Spinach 250g', price: 25, category: 'Vegetables', shopName: 'Organic Farm Fresh', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=200&fit=crop', stock: 12, rating: 4.4 },
  { _id: '7', name: 'Yellow Lentils 1kg', price: 110, category: 'Grains', shopName: 'Green Valley Store', image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=300&h=200&fit=crop', stock: 25, rating: 4.5 },
  { _id: '8', name: 'Mango Juice 1L', price: 80, category: 'Beverages', shopName: 'Daily Fresh', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=200&fit=crop', stock: 18, rating: 4.2 },
  { _id: '9', name: 'Potato Chips 100g', price: 30, category: 'Snacks', shopName: 'Bakers Corner', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=200&fit=crop', stock: 30, rating: 4.1 },
  { _id: '10', name: 'Paneer 200g', price: 85, category: 'Dairy', shopName: 'Daily Fresh', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop', stock: 7, rating: 4.9 },
  { _id: '11', name: 'Banana Dozen', price: 50, category: 'Fruits', shopName: 'Fruit Paradise', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=200&fit=crop', stock: 20, rating: 4.3 },
  { _id: '12', name: 'Onions 2kg', price: 40, category: 'Vegetables', shopName: 'Organic Farm Fresh', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=300&h=200&fit=crop', stock: 50, rating: 4.4 },
]

const categories = ['All', 'Vegetables', 'Fruits', 'Dairy', 'Bakery', 'Snacks', 'Beverages', 'Grains']

function ProductListingPage() {
  const { addToCart } = useCart()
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
                    className={`block w-full text-left px-3 py-2 rounded-xl text-sm mb-1 transition ${selectedCategory === cat ? 'bg-mint text-primary font-medium' : 'text-textsec hover:bg-gray-50'}`}>
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mb-5">
                <p className="text-sm font-medium text-textdark mb-2">Max Price: ₹{maxPrice}</p>
                <input type="range" min="20" max="500" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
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
                    <Link to={`/customer/products/${product._id}`}>
                      <img src={product.image} alt={product.name} className="w-full h-36 object-cover" />
                    </Link>
                    <div className="p-3">
                      <p className="text-xs text-textsec">🏪 {product.shopName}</p>
                      <Link to={`/customer/products/${product._id}`}>
                        <h3 className="font-semibold text-textdark text-sm mt-1 line-clamp-2 hover:text-primary">{product.name}</h3>
                      </Link>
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
