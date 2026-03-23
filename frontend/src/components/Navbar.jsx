import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const navLinks = [
  { to: '/', label: 'Trang chủ' },
  { to: '/lookup', label: 'Tra cứu' },
  { to: '/request', label: 'Gửi yêu cầu' },
  { to: '/track', label: 'Theo dõi' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 814 1000" className="w-5 h-5 fill-black" xmlns="http://www.w3.org/2000/svg">
                <path d="M 788.1 340.9 c -5.8 4.5 -108.2 62.2 -108.2 190.5 c 0 148.4 130.3 200.9 134.2 202.2 c -0.6 3.2 -20.7 71.9 -68.7 141.9 c -42.8 61.6 -87.5 123.1 -155.5 123.1 s -85.5 -39.5 -164 -39.5 c -76 0 -103.7 40.8 -165.9 40.8 s -105 -57.8 -155.5 -127.4 C 46 443.5 27 243.4 27 141.9 C 27 64.7 79.1 -4 181.5 -4 s 128.7 36.8 233.5 36.8 c 91.5 0 124.3 -36.8 234.2 -36.8 c 52.1 0 102.6 29.4 138.7 88.3 z m -188.8 -108.8 c -42.8 -50.7 -98.3 -70.2 -153.2 -70.2 c -0.6 0 -0.6 0.6 0 1.2 c 0 0 111.9 100.2 111.9 237.1 c 0 101.4 -52.7 158.4 -85.5 199.2 c -37.4 45.5 -94.4 102.6 -189.8 102.6 s -126.1 -31.2 -179.6 -77.8 c 6.4 1.9 37.4 4.5 65.2 4.5 c 105.6 0 179.6 -47.3 214.9 -91.5 c 35.3 -44.2 52.7 -100.6 52.7 -155.5 c 0 -65.8 -25.2 -130.1 -73.1 -177.9 c -45.5 -45.5 -105.6 -70.2 -163.2 -70.2 H 190.9 c 0 0 -8.9 0 -8.9 6.4 c 0 7.7 109.5 38.4 109.5 219 c 0 81.1 -30.6 143.3 -63.4 181.1 c -39.5 44.8 -103.7 68.7 -167.9 68.7 c 0 0 -17.9 0 -17.9 -1.3 z"/>
              </svg>
            </div>
            <span className="text-white font-semibold text-sm tracking-tight">Bảo Hành Apple</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  pathname === link.to
                    ? 'bg-white text-black'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to="/lookup" className="btn-primary text-sm py-2 px-5">
              Tra cứu ngay
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-neutral-800 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 mb-1 ${
                  pathname === link.to
                    ? 'bg-white text-black'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/lookup"
              onClick={() => setMenuOpen(false)}
              className="btn-primary text-sm text-center block mt-2"
            >
              Tra cứu ngay
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
