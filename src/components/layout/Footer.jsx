import { Link } from 'react-router-dom'
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube, FiMapPin, FiPhone, FiMail } from 'react-icons/fi'

const FOOTER_LINKS = {
  About: [
    { label: 'Our Story', to: '/about' },
    { label: 'Team', to: '/about#team' },
    { label: 'Awards', to: '/about#awards' },
    { label: 'Careers', to: '/careers' },
    { label: 'Press', to: '/press' },
  ],
  Services: [
    { label: 'Rooms & Suites', to: '/rooms' },
    { label: 'Dining', to: '/activities#dining' },
    { label: 'Spa & Wellness', to: '/facilities#spa' },
    { label: 'Weddings', to: '/activities#wedding' },
    { label: 'Meetings', to: '/activities#meetings' },
  ],
  Support: [
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Cancellation Policy', to: '/policies#cancellation' },
    { label: 'Privacy Policy', to: '/policies#privacy' },
    { label: 'Terms & Conditions', to: '/policies#terms' },
  ],
}

const PAYMENT_ICONS = ['visa', 'mastercard', 'amex', 'paypal', 'applepay', 'googlepay']

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="font-serif text-2xl font-bold">Travel Tour</div>
              <div className="text-xs tracking-widest uppercase text-white/50 mt-1">Luxury Hotel</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Where timeless elegance meets modern luxury. Experience world-class hospitality in the heart of the city.
            </p>
            {/* Contact */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-sm text-white/60">
                <FiMapPin size={14} className="text-gold mt-0.5 shrink-0" />
                <span>123 Luxury Boulevard, Dhaka 1216, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <FiPhone size={14} className="text-gold shrink-0" />
                <a href="tel:+8801700000000" className="hover:text-gold transition-colors">+880 1700-000000</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <FiMail size={14} className="text-gold shrink-0" />
                <a href="mailto:info@traveltourhotel.com" className="hover:text-gold transition-colors">info@traveltourhotel.com</a>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { icon: FiInstagram, href: '#', label: 'Instagram' },
                { icon: FiFacebook, href: '#', label: 'Facebook' },
                { icon: FiTwitter, href: '#', label: 'Twitter' },
                { icon: FiYoutube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold hover:text-gold transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="font-medium text-white text-sm tracking-widest uppercase mb-5">{section}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/50 hover:text-gold transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Payment & Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} Travel Tour Hotel. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-white/40 text-xs">Pay Safely With</span>
              <div className="flex items-center gap-2">
                {/* Payment icons as text badges */}
                {['VISA', 'MC', 'AMEX', 'PayPal', '🍎Pay', 'GPay'].map((p) => (
                  <span key={p} className="text-xs bg-white/10 text-white/60 px-2 py-1 rounded">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
