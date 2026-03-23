import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-neutral-800 mt-20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 814 1000" className="w-4 h-4 fill-black" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 788.1 340.9 c -5.8 4.5 -108.2 62.2 -108.2 190.5 c 0 148.4 130.3 200.9 134.2 202.2 c -0.6 3.2 -20.7 71.9 -68.7 141.9 c -42.8 61.6 -87.5 123.1 -155.5 123.1 s -85.5 -39.5 -164 -39.5 c -76 0 -103.7 40.8 -165.9 40.8 s -105 -57.8 -155.5 -127.4 C 46 443.5 27 243.4 27 141.9 C 27 64.7 79.1 -4 181.5 -4 s 128.7 36.8 233.5 36.8 c 91.5 0 124.3 -36.8 234.2 -36.8 c 52.1 0 102.6 29.4 138.7 88.3 z m -188.8 -108.8 c -42.8 -50.7 -98.3 -70.2 -153.2 -70.2 c -0.6 0 -0.6 0.6 0 1.2 c 0 0 111.9 100.2 111.9 237.1 c 0 101.4 -52.7 158.4 -85.5 199.2 c -37.4 45.5 -94.4 102.6 -189.8 102.6 s -126.1 -31.2 -179.6 -77.8 c 6.4 1.9 37.4 4.5 65.2 4.5 c 105.6 0 179.6 -47.3 214.9 -91.5 c 35.3 -44.2 52.7 -100.6 52.7 -155.5 c 0 -65.8 -25.2 -130.1 -73.1 -177.9 c -45.5 -45.5 -105.6 -70.2 -163.2 -70.2 H 190.9 c 0 0 -8.9 0 -8.9 6.4 c 0 7.7 109.5 38.4 109.5 219 c 0 81.1 -30.6 143.3 -63.4 181.1 c -39.5 44.8 -103.7 68.7 -167.9 68.7 c 0 0 -17.9 0 -17.9 -1.3 z"/>
                </svg>
              </div>
              <span className="text-white font-semibold text-sm">Bảo Hành Apple</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Hệ thống tra cứu và quản lý bảo hành sản phẩm Apple chính hãng.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Tra cứu nhanh</h4>
            <ul className="space-y-2">
              {[
                { to: '/lookup', label: 'Tra cứu theo IMEI/Serial' },
                { to: '/lookup', label: 'Tra cứu theo đơn hàng' },
                { to: '/request', label: 'Gửi yêu cầu bảo hành' },
                { to: '/track', label: 'Theo dõi yêu cầu' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-neutral-400 hover:text-white text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Hỗ trợ</h4>
            <div className="space-y-2 text-sm text-neutral-400">
              <p>📞 1800 1234</p>
              <p>📧 support@apple-warranty.vn</p>
              <p>⏰ T2 - T7: 8:00 - 22:00</p>
              <p>🗓️ CN: 9:00 - 18:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-xs">
            © 2024 Apple Warranty Management. API ready for microservices integration.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-apple-green animate-pulse-slow"></div>
            <span className="text-neutral-500 text-xs">API running on port 5001</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
