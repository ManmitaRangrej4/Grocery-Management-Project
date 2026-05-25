import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { PrivateRoute, VendorRoute, CustomerRoute } from './routes/ProtectedRoutes'

// // Layout
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'

// // Common Pages
import LandingPage from './pages/common/LandingPage'
import LoginPage from './pages/common/LoginPage'
import RegisterPage from './pages/common/RegisterPage'
import { ForgotPasswordPage, AboutPage, ContactPage } from './pages/common/OtherPages'

// // Customer Pages
 import CustomerDashboard from './pages/customer/CustomerDashboard'
 import ProductListingPage from './pages/customer/ProductListingPage'
 import ShopDetailPage from './pages/customer/ShopDetailPage'
 import {
   ProductDetailPage,
   CartPage,
   CheckoutPage,
   OrderHistoryPage,
   OrderTrackingPage,
   ProfilePage
 } from './pages/customer/CustomerPages'

// // Vendor Pages
 import VendorDashboard from './pages/vendor/VendorDashboard'
 import {
   ProductManagementPage,
   InventoryManagementPage,
   OrderManagementPage,
   SalesReportsPage,
   ShopProfilePage
 } from './pages/vendor/VendorPages'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>

            {/* ── Common Routes ── */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* ── Customer Routes ── */}
            <Route path="/customer/dashboard" element={
              <CustomerRoute><CustomerDashboard /></CustomerRoute>
            } />
            <Route path="/customer/products" element={<ProductListingPage />} />
            <Route path="/customer/products/:id" element={<ProductDetailPage />} />
            <Route path="/shop/:shopName" element={<ShopDetailPage />} />
            <Route path="/customer/cart" element={
              <PrivateRoute><CartPage /></PrivateRoute>
            } />
            <Route path="/customer/checkout" element={
              <PrivateRoute><CheckoutPage /></PrivateRoute>
            } />
            <Route path="/customer/orders" element={
              <PrivateRoute><OrderHistoryPage /></PrivateRoute>
            } />
            <Route path="/customer/orders/:id" element={
              <PrivateRoute><OrderTrackingPage /></PrivateRoute>
            } />
            <Route path="/customer/profile" element={
              <PrivateRoute><ProfilePage /></PrivateRoute>
            } />

            {/* ── Vendor Routes ── */}
            <Route path="/vendor/dashboard" element={
              <VendorRoute><VendorDashboard /></VendorRoute>
            } />
            <Route path="/vendor/products" element={
              <VendorRoute><ProductManagementPage /></VendorRoute>
            } />
            <Route path="/vendor/products/add" element={
              <VendorRoute><ProductManagementPage /></VendorRoute>
            } />
            <Route path="/vendor/inventory" element={
              <VendorRoute><InventoryManagementPage /></VendorRoute>
            } />
            <Route path="/vendor/orders" element={
              <VendorRoute><OrderManagementPage /></VendorRoute>
            } />
            <Route path="/vendor/sales" element={
              <VendorRoute><SalesReportsPage /></VendorRoute>
            } />
            <Route path="/vendor/shop-profile" element={
              <VendorRoute><ShopProfilePage /></VendorRoute>
            } />

            {/* 404 */}
            <Route path="*" element={
              <div className="min-h-screen bg-mint flex flex-col items-center justify-center text-center px-4">
                <div className="text-8xl mb-6">🔍</div>
                <h1 className="text-4xl font-bold text-textdark mb-2">404</h1>
                <p className="text-textsec mb-6">Oops! Page not found.</p>
                <a href="/" className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-textdark transition">
                  Go Home
                </a>
              </div>
            } />

          </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App




// function App() {
//   return (
//     <div>
//       <h1>Hello Grocery Project</h1>
//     </div>
//   )
// }

// export default App