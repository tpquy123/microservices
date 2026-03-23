import { useState } from 'react'
import { HiSearch, HiX } from 'react-icons/hi'
import { lookupWarranty } from '../api/warrantyApi'
import WarrantyCard from '../components/WarrantyCard'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'

const TABS = [
  { id: 'imei', label: 'IMEI / Serial', placeholder: 'Nhập IMEI hoặc Serial Number (VD: 355424090000001)', hint: 'Tìm IMEI trong Cài đặt > Giới thiệu hoặc trên hộp sản phẩm.' },
  { id: 'order', label: 'Mã đơn hàng', placeholder: 'Nhập mã đơn hàng (VD: ORD-2024-001)', hint: 'Mã đơn hàng có trong email xác nhận mua hàng của bạn.' },
]

export default function Lookup() {
  const [activeTab, setActiveTab] = useState('imei')
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const currentTab = TABS.find((t) => t.id === activeTab)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const data = await lookupWarranty(query.trim())
      setResult(data.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setQuery('')
    setResult(null)
    setError('')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Tra cứu bảo hành</h1>
        <p className="text-neutral-400">Kiểm tra thông tin bảo hành sản phẩm Apple của bạn</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-neutral-900 p-1 rounded-2xl gap-1 mb-6 border border-neutral-800">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setQuery(''); setResult(null); setError('') }}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-white text-black shadow-lg'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="relative flex gap-3">
          <div className="relative flex-1">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={currentTab.placeholder}
              className="input-field pl-12 pr-10"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
              >
                <HiX size={18} />
              </button>
            )}
          </div>
          <button type="submit" disabled={!query.trim() || loading} className="btn-primary px-6 flex-shrink-0">
            {loading ? <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin block" /> : 'Tìm kiếm'}
          </button>
        </div>
        <p className="text-neutral-500 text-xs mt-2 ml-1">{currentTab.hint}</p>
      </form>

      {/* Results */}
      {loading && (
        <div className="flex justify-center py-16">
          <Spinner text="Đang tra cứu thông tin bảo hành..." />
        </div>
      )}

      {error && !loading && <Alert type="error" message={error} className="mt-4" />}

      {result && !loading && (
        <div className="mt-6 animate-slide-up">
          <p className="text-neutral-400 text-sm mb-4">
            Tìm thấy thông tin bảo hành cho: <span className="text-white font-medium">{query}</span>
          </p>
          <WarrantyCard product={result.product} warranty={result.warranty} />
        </div>
      )}

      {/* Sample Data Hint */}
      {!result && !loading && !error && (
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 mt-8">
          <p className="text-neutral-400 text-sm mb-3 font-medium">Dữ liệu mẫu để thử nghiệm:</p>
          <div className="space-y-2 text-sm font-mono">
            {[
              { label: 'iPhone 15 Pro Max', value: '355424090000001' },
              { label: 'iPhone 14', value: '355424090000002' },
              { label: 'MacBook Pro M3', value: '355424090000003' },
              { label: 'Đơn hàng iPad Pro', value: 'ORD-2024-075' },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setQuery(item.value)}
                className="flex items-center gap-3 w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-900 transition-colors group"
              >
                <span className="text-neutral-500">{item.label}:</span>
                <span className="text-white group-hover:text-neutral-300">{item.value}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
