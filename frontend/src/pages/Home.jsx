import { Link } from 'react-router-dom'
import { HiSearch, HiShieldCheck, HiClipboardList, HiLocationMarker } from 'react-icons/hi'

const features = [
  {
    icon: HiSearch,
    title: 'Tra cứu bảo hành',
    desc: 'Nhập IMEI, Serial Number hoặc mã đơn hàng để kiểm tra thông tin bảo hành nhanh chóng.',
    link: '/lookup',
    color: 'text-white',
    bg: 'bg-white/10',
  },
  {
    icon: HiShieldCheck,
    title: 'Gửi yêu cầu bảo hành',
    desc: 'Mô tả sự cố thiết bị và gửi yêu cầu bảo hành trực tiếp đến trung tâm dịch vụ ủy quyền.',
    link: '/request',
    color: 'text-apple-green',
    bg: 'bg-apple-green/10',
  },
  {
    icon: HiClipboardList,
    title: 'Theo dõi yêu cầu',
    desc: 'Kiểm tra trạng thái xử lý theo thời gian thực với thanh tiến trình chi tiết.',
    link: '/track',
    color: 'text-apple-orange',
    bg: 'bg-apple-orange/10',
  },
  {
    icon: HiLocationMarker,
    title: 'Lịch sử bảo hành',
    desc: 'Xem toàn bộ lịch sử bảo hành và các lần sửa chữa của thiết bị.',
    link: '/history',
    color: 'text-apple-red',
    bg: 'bg-apple-red/10',
  },
]

const productLines = [
  { name: 'iPhone', emoji: '📱' },
  { name: 'iPad', emoji: '⬜' },
  { name: 'MacBook', emoji: '💻' },
  { name: 'Apple Watch', emoji: '⌚' },
  { name: 'AirPods', emoji: '🎧' },
  { name: 'Mac', emoji: '🖥️' },
  { name: 'Apple TV', emoji: '📺' },
  { name: 'HomePod', emoji: '🔊' },
]

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* ── Hero ────────────────────────────────── */}
      <section className="pt-16 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 border border-neutral-700 mb-8">
            <span className="w-2 h-2 rounded-full bg-apple-green animate-pulse-slow"></span>
            <span className="text-neutral-400 text-sm">Hệ thống bảo hành chính hãng</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight text-white">
            Tra cứu bảo hành
            <br />
            <span className="text-neutral-400">sản phẩm Apple</span>
          </h1>

          <p className="text-neutral-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Kiểm tra thông tin bảo hành, gửi yêu cầu sửa chữa và theo dõi tiến trình xử lý 
            cho mọi sản phẩm Apple của bạn.
          </p>

          {/* Hero CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/lookup" className="btn-primary text-base px-8 py-3.5 w-full sm:w-auto">
              🔍 Tra cứu ngay
            </Link>
            <Link to="/request" className="btn-secondary text-base px-8 py-3.5 w-full sm:w-auto">
              🛡️ Gửi yêu cầu bảo hành
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">Tính năng chính</h2>
          <p className="text-neutral-400">Quản lý bảo hành thiết bị Apple một cách dễ dàng</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <Link
                key={f.title}
                to={f.link}
                className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 group hover:border-neutral-600 hover:bg-neutral-900 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={f.color} size={24} />
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* ── Products ────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-2">Sản phẩm được hỗ trợ</h2>
          <p className="text-neutral-400 mb-8">Toàn bộ hệ sinh thái Apple đều được bảo hành tại đây</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {productLines.map((p) => (
              <Link
                key={p.name}
                to="/lookup"
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-600 transition-all duration-200 group"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform duration-200">{p.emoji}</span>
                <span className="text-white text-xs font-medium text-center">{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: '50K+', label: 'Sản phẩm được bảo hành' },
            { value: '99.9%', label: 'Uptime hệ thống' },
            { value: '< 2h', label: 'Thời gian phản hồi' },
            { value: 'API', label: 'Microservices Ready' },
          ].map((stat) => (
            <div key={stat.label} className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 text-center">
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-neutral-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
