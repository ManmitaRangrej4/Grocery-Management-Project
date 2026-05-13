import { useCart } from '../../context/CartContext'
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-softgreen/30">
      <Link to={`/customer/products/${product._id}`}>
        <img
          src={product.image || 'https://via.placeholder.com/300x200?text=No+Image'}
          alt={product.name}
          className="w-full h-40 object-cover"
        />
      </Link>
      <div className="p-4">
        <p className="text-xs text-textsec mb-1">🏪 {product.shopName || 'Local Shop'}</p>
        <Link to={`/customer/products/${product._id}`}>
          <h3 className="font-semibold text-textdark text-sm mb-1 hover:text-primary transition line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-xs text-textsec mb-2">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="text-primary font-bold text-lg">₹{product.price}</span>
          {product.stock > 0 ? (
            <button
              onClick={() => addToCart(product)}
              className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium hover:bg-orange-600 transition"
            >
              + Add
            </button>
          ) : (
            <span className="text-red-500 text-xs font-medium">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
