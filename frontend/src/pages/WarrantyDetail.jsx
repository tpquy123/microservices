import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getWarrantyById } from '../api/warrantyApi'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'
import { formatDate, formatCurrency, getWarrantyStatusInfo } from '../utils/helpers'
import { HiArrowLeft, HiShieldCheck, HiOfficeBuilding } from 'react-icons/hi'

export default function WarrantyDetail() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getWarrantyById(id)
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Spinner size="lg" text="Đang tải thông tin bảo hành..." />
    </div>
  )

  if (error) return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Alert type="error" message={error} />
      <Link to="/lookup" className="btn-secondary mt-6 inline-flex items-center gap-2">
        <HiArrowLeft /> Quay lại tra cứu
      </Link>
    </div>
  )

  if (!data) return null

  const { product, startDate, endDate, warrantyType, status, coverageDetails, daysRemaining, notes } = data
  const statusInfo = getWarrantyStatusInfo(status)
  const totalDays = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))
  const progress = status === 'Active' ? Math.max(0, Math.min(100, (daysRemaining / totalDays) * 100)) : 0

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      {/* Back */}
      <Link to="/lookup" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white text-sm mb-8 transition-colors">
        <HiArrowLeft /> Quay lại tra cứu
      </Link>

      {/* Header Card */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-8 mb-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">{product?.productName}</h1>
            <p className="text-neutral-400 text-sm font-mono">
              IMEI: {product?.imei} · Serial: {product?.serial}
            </p>
          </div>
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border flex-shrink-0
            ${statusInfo.bg} ${statusInfo.color} ${statusInfo.border}`}>
            <span className={`w-2 h-2 rounded-full ${statusInfo.dot} ${status === 'Active' ? 'animate-pulse' : ''}`} />
            {statusInfo.label}
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-neutral-400">Thời hạn bảo hành</span>
            <span className={`font-semibold ${statusInfo.color}`}>
              {status === 'Active' ? `Còn ${daysRemaining} ngày` : statusInfo.label}
            </span>
          </div>
          <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                status === 'Active' ? 'bg-apple-green' : status === 'Expired' ? 'bg-apple-red' : 'bg-neutral-600'
              }`}
              style={{ width: `${status === 'Expired' ? 100 : progress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-neutral-500 mt-1.5">
            <span>{formatDate(startDate)}</span>
            <span>{formatDate(endDate)}</span>
          </div>
        </div>

        {/* Warranty Type Badges */}
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-neutral-700 text-white text-xs font-semibold">
            <HiShieldCheck size={12} /> {warrantyType}
          </span>
          {coverageDetails?.hardware && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-xs">✓ Phần cứng</span>
          )}
          {coverageDetails?.accidentalDamage && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-xs">✓ Tai nạn</span>
          )}
          {coverageDetails?.technicalSupport && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-xs">✓ Hỗ trợ kỹ thuật</span>
          )}
        </div>
      </div>

      {/* Product Info */}
      {product && (
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
            <HiOfficeBuilding className="text-neutral-400" /> Thông tin sản phẩm & mua hàng
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Sản phẩm', value: product.productName },
              { label: 'Dòng máy', value: product.productLine },
              { label: 'Màu sắc', value: product.color },
              { label: 'Dung lượng', value: product.storage },
              { label: 'Ngày mua', value: formatDate(product.purchaseDate) },
              { label: 'Giá mua', value: formatCurrency(product.purchasePrice) },
              { label: 'Đại lý', value: product.dealerName },
              { label: 'Địa chỉ', value: product.dealerAddress },
              { label: 'Mã đơn hàng', value: product.orderCode || '—' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-neutral-500 text-xs mb-0.5">{item.label}</p>
                <p className="text-white">{item.value || '—'}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {notes && (
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-semibold mb-2">Ghi chú</h3>
          <p className="text-neutral-400 text-sm">{notes}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        {status === 'Active' && product?.imei && (
          <Link to={`/request?imei=${product.imei}`} className="btn-primary">
            🛡️ Gửi yêu cầu bảo hành
          </Link>
        )}
        {product?.imei && (
          <Link to={`/history/${product.imei}`} className="btn-secondary">
            📋 Xem lịch sử bảo hành
          </Link>
        )}
      </div>
    </div>
  )
}
