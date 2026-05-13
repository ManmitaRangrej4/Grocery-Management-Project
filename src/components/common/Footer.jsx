import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold mb-3">🛒 LocalBasket</h2>
          <p className="text-softgreen text-sm leading-relaxed">
            Connecting local grocery shops with customers. Fresh, fast, and local.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3 text-mint">Quick Links</h3>
          <ul className="space-y-2 text-sm text-softgreen">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/customer/products" className="hover:text-white transition">Products</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* For Vendors */}
        <div>
          <h3 className="font-semibold mb-3 text-mint">For Shop Owners</h3>
          <ul className="space-y-2 text-sm text-softgreen">
            <li><Link to="/register" className="hover:text-white transition">Register Your Shop</Link></li>
            <li><Link to="/vendor/dashboard" className="hover:text-white transition">Vendor Dashboard</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Get Support</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3 text-mint">Contact Us</h3>
          <ul className="space-y-2 text-sm text-softgreen">
            <li>📧 support@localbasket.com</li>
            <li>📞 +91 98765 43210</li>
            <li>📍 Nashik, Maharashtra</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-softgreen/30 text-center py-4 text-sm text-softgreen">
        © 2026 LocalBasket. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
