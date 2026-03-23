import { useState } from 'react'
import { getWarrantyHistory } from '../api/warrantyApi'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'
import { formatDate, formatDateTime, getWarrantyStatusInfo, getRequestStatusInfo, getIssueCategoryLabel } from '../utils/helpers'
import { HiSearch, HiShieldCheck, HiClipboardList } from 'react-icons/hi'
import { Link } from 'react-router-dom'

export default function WarrantyHistory() {
  const [imei, setImei] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!imei.trim()) return
    setLoading(true)
    setError('')
    setData(null)
    try {
      const res = await getWarrantyHistory(imei.trim())
      setData(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Lịch sử bảo hành</h1>
        <p className="text-neutral-400">Xem toàn bộ lịch sử bảo hành và các yêu cầu sửa chữa</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <div className="relative flex-1">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
          <input
            value={imei}
            onChange={(e) => setImei(e.target.value)}
            placeholder="Nhập IMEI thiết bị (VD: 355424090000001)"
            className="input-field pl-12"
          />
        </div>
        <button type="submit" disabled={!imei.trim() || loading} className="btn-primary flex-shrink-0 px-6">
          Xem lịch sử
        </button>
      </form>

      {loading && <div className="flex justify-center py-16"><Spinner text="Đang tải lịch sử..." /></div>}
      {error && !loading && <Alert type="error" message={error} />}

      {data && !loading && (
        <div className="space-y-6 animate-slide-up">
          {/* Product + Warranty Overview */}
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-neutral-700">
                <HiShieldCheck className="text-white" size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-white font-semibold text-lg leading-tight">{data.product?.productName}</h2>
                <p className="text-neutral-400 text-sm font-mono mt-1">
                  IMEI: {data.product?.imei} · Serial: {data.product?.serial}
                </p>
                {data.product?.orderCode && (
                  <p className="text-neutral-400 text-sm font-mono">Đơn hàng: {data.product?.orderCode}</p>
                )}
              </div>
              {data.warranty && (
                <div>
                  {(() => {
                    const si = getWarrantyStatusInfo(data.warranty.status)
                    return (
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${si.bg} ${si.color} ${si.border}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${si.dot}`} />
                        {si.label}
                      </div>
                    )
                  })()}
                </div>
              )}
            </div>

            {data.warranty && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-neutral-800 text-sm">
                <div><p className="text-neutral-500 text-xs">Loại bảo hành</p><p className="text-white">{data.warranty.warrantyType}</p></div>
                <div><p className="text-neutral-500 text-xs">Bắt đầu</p><p className="text-white">{formatDate(data.warranty.startDate)}</p></div>
                <div><p className="text-neutral-500 text-xs">Kết thúc</p><p className="text-white">{formatDate(data.warranty.endDate)}</p></div>
                <div>
                  <p className="text-neutral-500 text-xs">Còn lại</p>
                  <p className={`font-semibold ${getWarrantyStatusInfo(data.warranty.status).color}`}>
                    {data.warranty.status === 'Active' ? `${data.warranty.daysRemaining} ngày` : '—'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Repair History */}
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <HiClipboardList className="text-neutral-400" />
                Lịch sử yêu cầu bảo hành
              </h2>
              <span className="text-neutral-400 text-sm">{data.requests?.length || 0} yêu cầu</span>
            </div>

            {!data.requests?.length ? (
              <div className="text-center py-12">
                <p className="text-neutral-400 text-4xl mb-3">📋</p>
                <p className="text-neutral-400">Chưa có yêu cầu bảo hành nào</p>
                {data.warranty?.status === 'Active' && (
                  <Link to={`/request?imei=${data.product.imei}`} className="btn-primary mt-4 inline-block text-sm">
                    Gửi yêu cầu ngay
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {data.requests.map((req) => {
                  const si = getRequestStatusInfo(req.currentStatus)
                  return (
                    <div key={req._id} className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-neutral-600 transition-all">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <p className="text-white font-mono text-sm font-semibold">{req.requestCode}</p>
                          <p className="text-neutral-500 text-xs mt-0.5">{formatDateTime(req.createdAt)}</p>
                        </div>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-800 border border-neutral-700 ${si.color} flex-shrink-0`}>
                          {si.label}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                        <div><span className="text-neutral-500">Loại: </span><span className="text-white">{getIssueCategoryLabel(req.issueCategory)}</span></div>
                        {req.estimatedCompletion && (
                          <div><span className="text-neutral-500">Dự kiến: </span><span className="text-white">{formatDate(req.estimatedCompletion)}</span></div>
                        )}
                      </div>
                      <p className="text-neutral-400 text-sm line-clamp-2 mb-3">{req.issueDescription}</p>
                      <Link
                        to={`/track?code=${req.requestCode}`}
                        className="text-white hover:text-neutral-300 text-sm font-medium transition-colors"
                      >
                        Xem tiến trình →
                      </Link>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {!data && !loading && !error && (
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 text-center">
          <p className="text-neutral-400 text-sm">Nhập IMEI để xem toàn bộ lịch sử bảo hành và sửa chữa của thiết bị.</p>
        </div>
      )}
    </div>
  )
}
