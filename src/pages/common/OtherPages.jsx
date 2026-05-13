import { useState } from 'react'
import { Link } from 'react-router-dom'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-mint flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md text-center">
        <div className="text-5xl mb-4">🔐</div>
        <h1 className="text-2xl font-bold text-textdark mb-2">Forgot Password?</h1>
        <p className="text-textsec text-sm mb-6">Enter your email and we'll send a reset link</p>
        {sent ? (
          <div className="bg-mint border border-softgreen text-primary px-4 py-4 rounded-xl">
            ✅ Reset link sent to <strong>{email}</strong>. Check your inbox!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
            <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition">
              Send Reset Link
            </button>
          </form>
        )}
        <Link to="/login" className="text-primary text-sm mt-4 block hover:underline">← Back to Login</Link>
      </div>
    </div>
  )
}

export function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-mint py-16 px-4 text-center">
        <h1 className="text-4xl font-bold text-textdark">About LocalBasket</h1>
        <p className="text-textsec mt-4 max-w-2xl mx-auto text-lg">
          We connect local grocery shops with customers, making it easy to shop fresh and support local businesses.
        </p>
      </section>

      <section className="py-14 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-textdark mb-4">Our Mission</h2>
            <p className="text-textsec leading-relaxed">
              LocalBasket was built with one goal — to bring local grocery stores online and help them compete in the digital age. 
              We believe local shops are the heart of every community and deserve the tools to thrive.
            </p>
            <p className="text-textsec leading-relaxed mt-4">
              For customers, we provide a single platform to browse multiple local shops, compare prices, and get fresh groceries delivered.
            </p>
          </div>
          <div className="text-9xl text-center">🌿</div>
        </div>
      </section>

      <section className="py-14 px-4 bg-mint">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-textdark text-center mb-10">Why Choose LocalBasket?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🏪', title: 'Support Local', desc: 'Every purchase supports a local grocery shop owner in your community.' },
              { icon: '🌿', title: 'Fresh Products', desc: 'Local shops provide the freshest produce sourced directly from farmers.' },
              { icon: '💰', title: 'Best Prices', desc: 'Compare prices across multiple shops and get the best deals every time.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-textdark mb-2">{item.title}</h3>
                <p className="text-textsec text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const faqs = [
    { q: 'How do I register as a customer?', a: 'Click Register on the homepage, select Customer, fill in your details and you are ready to shop.' },
    { q: 'How can I register my shop?', a: 'Click Register, select Shop Owner, fill your shop details and start selling immediately.' },
    { q: 'Is delivery available in my area?', a: 'Delivery depends on the local shops in your area. Check the shops available near your location.' },
    { q: 'How do I track my order?', a: 'Go to your Customer Dashboard > Orders > click on any order to see its real-time status.' },
    { q: 'What payment methods are accepted?', a: 'We accept Cash on Delivery, UPI, Net Banking and Credit/Debit Cards.' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen">
      <section className="bg-mint py-16 px-4 text-center">
        <h1 className="text-4xl font-bold text-textdark">Contact Us</h1>
        <p className="text-textsec mt-4">We'd love to hear from you. Reach out anytime!</p>
      </section>

      <section className="py-14 px-4 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-3xl shadow-sm p-8">
          <h2 className="text-xl font-bold text-textdark mb-6">Send us a Message</h2>
          {sent ? (
            <div className="bg-mint border border-softgreen text-primary px-4 py-4 rounded-xl text-center">
              ✅ Message sent! We'll get back to you within 24 hours.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {['name', 'email', 'subject'].map(field => (
                <div key={field}>
                  <label className="block text-sm font-medium text-textdark mb-1 capitalize">{field}</label>
                  <input type={field === 'email' ? 'email' : 'text'} value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })} required
                    placeholder={`Enter your ${field}`}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary" />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-textdark mb-1">Message</label>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required rows={4}
                  placeholder="Write your message here..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary resize-none" />
              </div>
              <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-textdark transition">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-xl font-bold text-textdark mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-5 py-4 font-medium text-textdark flex justify-between items-center">
                  {faq.q}
                  <span className="text-primary text-lg">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-textsec">{faq.a}</div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 bg-mint rounded-2xl p-6">
            <h3 className="font-bold text-textdark mb-3">Contact Info</h3>
            <div className="space-y-2 text-sm text-textsec">
              <p>📧 support@localbasket.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Nashik, Maharashtra, India</p>
              <p>🕐 Mon–Sat: 9AM to 6PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
