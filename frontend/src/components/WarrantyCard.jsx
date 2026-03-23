import { Link } from 'react-router-dom'
import { formatDate, formatCurrency, getWarrantyStatusInfo } from '../utils/helpers'
import { HiChevronRight } from 'react-icons/hi'

export default function WarrantyCard({ product, warranty, compact = false }) {
  if (!product || !warranty) return null
  const statusInfo = getWarrantyStatusInfo(warranty.status)
  const progress = warranty.status === 'Active'
    ? Math.max(0, Math.min(100, (warranty.daysRemaining / 365) * 100))
    : 0

  return (
    <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-600 transition-all duration-300 animate-slide-up">
      <div className="flex items-start justify-between gap-4 mb-5">
        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-lg leading-tight truncate">
            {product.productName}
          </h3>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-neutral-400">
            <span>IMEI: <span className="text-white/80 font-mono">{product.imei}</span></span>
            <span>Serial: <span className="text-white/80 font-mono">{product.serial}</span></span>
          </div>
        </div>

        {/* Status Badge */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${statusInfo.bg} ${statusInfo.color} ${statusInfo.border} flex-shrink-0`}>
          <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></span>
          {statusInfo.label}
        </div>
      </div>

      {/* Warranty Details Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
        <div>
          <p className="text-neutral-500 text-xs mb-1">Bắt đầu</p>
          <p className="text-white text-sm font-medium">{formatDate(warranty.startDate)}</p>
        </div>
        <div>
          <p className="text-neutral-500 text-xs mb-1">Kết thúc</p>
          <p className="text-white text-sm font-medium">{formatDate(warranty.endDate)}</p>
        </div>
        <div>
          <p className="text-neutral-500 text-xs mb-1">Còn lại</p>
          <p className={`text-sm font-semibold ${statusInfo.color}`}>
            {warranty.status === 'Active' ? `${warranty.daysRemaining} ngày` : '—'}
          </p>
        </div>
        <div>
          <p className="text-neutral-500 text-xs mb-1">Loại BH</p>
          <p className="text-white text-sm font-medium">{warranty.warrantyType}</p>
        </div>
      </div>

      {/* Progress Bar */}
      {warranty.status === 'Active' && (
        <div className="mb-5">
          <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-apple-green rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-neutral-500 text-xs mt-1.5">{Math.round(progress)}% thời hạn còn lại</p>
        </div>
      )}

      {/* Purchase Info */}
      {!compact && (
        <div className="flex flex-wrap gap-4 text-sm border-t border-neutral-800 pt-4">
          <div>
            <span className="text-neutral-500">Ngày mua: </span>
            <span className="text-white">{formatDate(product.purchaseDate)}</span>
          </div>
          <div>
            <span className="text-neutral-500">Đại lý: </span>
            <span className="text-white">{product.dealerName || '—'}</span>
          </div>
          {product.purchasePrice && (
            <div>
              <span className="text-neutral-500">Giá mua: </span>
              <span className="text-white">{formatCurrency(product.purchasePrice)}</span>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-3 mt-5">
        <Link
          to={`/warranty/${warranty._id}`}
          className="flex items-center gap-1.5 text-white hover:text-neutral-300 text-sm font-medium transition-colors"
        >
          Xem chi tiết <HiChevronRight size={16} />
        </Link>
        <Link
          to={`/history/${product.imei}`}
          className="flex items-center gap-1.5 text-neutral-400 hover:text-white text-sm font-medium transition-colors"
        >
          Lịch sử bảo hành <HiChevronRight size={16} />
        </Link>
        {warranty.status === 'Active' && (
          <Link
            to={`/request?imei=${product.imei}`}
            className="flex items-center gap-1.5 text-apple-orange hover:text-apple-orange/80 text-sm font-medium transition-colors"
          >
            Gửi yêu cầu <HiChevronRight size={16} />
          </Link>
        )}
      </div>
    </div>
  )
}
