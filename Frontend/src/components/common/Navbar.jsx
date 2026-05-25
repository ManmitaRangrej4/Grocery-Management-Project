import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

function Navbar() {
  const { user, role, logout } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/customer/products?search=${search}`)
  }

  const avatarLetter = user?.name ? user.name.charAt(0).toUpperCase() : '?'

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="text-primary font-bold text-2xl whitespace-nowrap">
          🛒 LocalBasket
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex items-center bg-mint rounded-full px-4 py-2 flex-1 max-w-md">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products, shops..."
            className="bg-transparent outline-none text-textdark w-full text-sm"
          />
          <button type="submit" className="text-primary ml-2 text-lg">🔍</button>
        </form>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">

          <Link to="/customer/products" className="text-textsec hover:text-primary text-sm font-medium transition">
            Products
          </Link>

          {/* ✅ Dashboard — only visible when customer is logged in */}
          {user && role === 'customer' && (
            <Link to="/customer/dashboard" className="text-textsec hover:text-primary text-sm font-medium transition">
              Dashboard
            </Link>
          )}

          <Link to="/about" className="text-textsec hover:text-primary text-sm font-medium transition">
            About
          </Link>

          {/* Guest */}
          {!user && (
            <>
              <Link to="/login" className="text-textsec hover:text-primary text-sm font-medium transition">
                Login
              </Link>
              <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-textdark transition">
                Register
              </Link>
            </>
          )}

          {/* Vendor */}
          {user && role === 'vendor' && (
            <>
              <Link to="/vendor/dashboard" className="text-textsec hover:text-primary text-sm font-medium transition">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-red-600 transition">
                Logout
              </button>
            </>
          )}

          {/* Customer */}
          {user && role === 'customer' && (
            <>
              {/* Cart Icon */}
              <Link to="/customer/cart" className="relative">
                <span className="text-2xl">🛒</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Circular Avatar */}
              <Link
                to="/customer/profile"
                title={`View Profile - ${user?.name}`}
                className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg hover:bg-textdark transition shadow-md"
              >
                {avatarLetter}
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl text-primary" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-4 pb-4 flex flex-col gap-3 shadow-md">
          <form onSubmit={handleSearch} className="flex items-center bg-mint rounded-full px-4 py-2">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search..."
              className="bg-transparent outline-none text-textdark w-full text-sm"
            />
            <button type="submit">🔍</button>
          </form>

          <Link to="/customer/products" className="text-textsec text-sm" onClick={() => setMenuOpen(false)}>
            Products
          </Link>

          {/* ✅ Dashboard in mobile — only for customer */}
          {user && role === 'customer' && (
            <Link to="/customer/dashboard" className="text-textsec text-sm" onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>
          )}

          <Link to="/about" className="text-textsec text-sm" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          {!user ? (
            <>
              <Link to="/login" className="text-textsec text-sm" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-full text-sm text-center" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          ) : (
            <>
              {role === 'customer' && (
                <Link to="/customer/profile" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
                  <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                    {avatarLetter}
                  </div>
                  <span className="text-textdark font-medium text-sm">{user.name}</span>
                </Link>
              )}
              <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-full text-sm">
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar