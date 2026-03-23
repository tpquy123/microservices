import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getWarrantyRequest } from '../api/warrantyApi'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'
import { formatDateTime, getRequestStatusInfo, getIssueCategoryLabel } from '../utils/helpers'
import { HiSearch } from 'react-icons/hi'

const TIMELINE_STEPS = [
  { key: 'Submitted', label: 'Đã gửi' },
  { key: 'Received', label: 'Tiếp nhận' },
  { key: 'Diagnosing', label: 'Chẩn đoán' },
  { key: 'Repairing', label: 'Sửa chữa' },
  { key: 'Completed', label: 'Hoàn thành' },
]

export default function TrackRequest() {
  const [searchParams] = useSearchParams()
  const [code, setCode] = useState(searchParams.get('code') || '')
  const [query, setQuery] = useState(code)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)

  useEffect(() => {
    const c = searchParams.get('code')
    if (c) {
      setCode(c)
      setQuery(c)
      fetchData(c)
    }
  }, [])

  const fetchData = async (q) => {
    setLoading(true)
    setError('')
    setData(null)
    try {
      const res = await getWarrantyRequest(q)
      setData(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    fetchData(query.trim())
  }

  const getStepStatus = (stepKey, currentStatus) => {
    const stepOrder = ['Submitted', 'Received', 'Diagnosing', 'Repairing', 'Waiting for Parts', 'Repaired', 'Completed']
    const currentIdx = stepOrder.indexOf(currentStatus)
    const stepIdx = stepOrder.indexOf(stepKey)
    if (currentStatus === 'Rejected' || currentStatus === 'Cancelled') return 'cancelled'
    if (stepIdx < currentIdx) return 'done'
    if (stepKey === currentStatus || (stepKey === 'Repairing' && currentStatus === 'Waiting for Parts') || (stepKey === 'Repairing' && currentStatus === 'Repaired')) return 'current'
    return 'pending'
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Theo dõi yêu cầu bảo hành</h1>
        <p className="text-neutral-400">Nhập mã yêu cầu để kiểm tra tiến trình xử lý</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <div className="relative flex-1">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập mã yêu cầu (VD: WR-1234567890-ABCD1234)"
            className="input-field pl-12"
          />
        </div>
        <button type="submit" disabled={!query.trim() || loading} className="btn-primary flex-shrink-0 px-6">
          Kiểm tra
        </button>
      </form>

      {loading && <div className="flex justify-center py-16"><Spinner text="Đang tra cứu..." /></div>}
      {error && !loading && <Alert type="error" message={error} />}

      {data && !loading && (
        <div className="space-y-6 animate-slide-up">
          {/* Request Header */}
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-neutral-500 text-xs mb-1">Mã yêu cầu</p>
                <p className="text-white font-mono font-semibold text-lg">{data.requestCode}</p>
              </div>
              <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border flex-shrink-0
                ${getRequestStatusInfo(data.currentStatus).color} bg-neutral-900 border-neutral-700`}>
                {getRequestStatusInfo(data.currentStatus).label}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-neutral-500 text-xs">Sản phẩm</p><p className="text-white">{data.product?.productName}</p></div>
              <div><p className="text-neutral-500 text-xs">Loại sự cố</p><p className="text-white">{getIssueCategoryLabel(data.issueCategory)}</p></div>
              <div><p className="text-neutral-500 text-xs">Ngày gửi</p><p className="text-white">{formatDateTime(data.createdAt)}</p></div>
              {data.estimatedCompletion && (
                <div><p className="text-neutral-500 text-xs">Dự kiến xong</p><p className="text-white">{formatDateTime(data.estimatedCompletion)}</p></div>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-neutral-800">
              <p className="text-neutral-500 text-xs mb-1">Mô tả sự cố</p>
              <p className="text-white text-sm">{data.issueDescription}</p>
            </div>
            {data.repairCenter?.name && (
              <div className="mt-4 pt-4 border-t border-neutral-800">
                <p className="text-neutral-500 text-xs mb-1">Trung tâm sửa chữa</p>
                <p className="text-white text-sm font-medium">{data.repairCenter.name}</p>
                <p className="text-neutral-500 text-xs">{data.repairCenter.address}</p>
              </div>
            )}
          </div>

          {/* Timeline */}
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6">
            <h2 className="text-white font-semibold mb-6">Tiến trình xử lý</h2>
            <div className="flex items-center justify-between relative mb-8">
              <div className="absolute left-0 right-0 top-5 h-0.5 bg-neutral-800 z-0" />
              {TIMELINE_STEPS.map((step, idx) => {
                const stepStatus = getStepStatus(step.key, data.currentStatus)
                return (
                  <div key={step.key} className="flex flex-col items-center gap-2 z-10 flex-1">
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-sm transition-all ${
                      stepStatus === 'done' ? 'bg-apple-green border-apple-green text-white' :
                      stepStatus === 'current' ? 'bg-white border-white text-black shadow-lg scale-110' :
                      stepStatus === 'cancelled' ? 'bg-apple-red/20 border-apple-red text-apple-red' :
                      'bg-neutral-900 border-neutral-700 text-neutral-500'
                    }`}>
                      {stepStatus === 'done' ? '✓' : idx + 1}
                    </div>
                    <span className={`text-xs font-medium text-center leading-tight ${
                      stepStatus === 'done' ? 'text-apple-green' :
                      stepStatus === 'current' ? 'text-white' :
                      'text-neutral-500'
                    }`}>{step.label}</span>
                  </div>
                )
              })}
            </div>

            {/* Status History */}
            <div>
              <h3 className="text-neutral-400 text-sm font-medium mb-4">Lịch sử trạng thái</h3>
              <div className="space-y-3">
                {[...data.statusHistory].reverse().map((h, idx) => (
                  <div key={idx} className="flex gap-4 p-3 rounded-xl bg-neutral-900">
                    <div className="flex-shrink-0">
                      <div className={`w-2 h-2 rounded-full mt-1.5 ${
                        idx === 0 ? 'bg-white' : 'bg-neutral-700'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className={`text-sm font-semibold ${
                          idx === 0 ? getRequestStatusInfo(h.status).color : 'text-neutral-400'
                        }`}>
                          {getRequestStatusInfo(h.status).label}
                        </span>
                        <span className="text-neutral-500 text-xs flex-shrink-0">{formatDateTime(h.updatedAt)}</span>
                      </div>
                      {h.note && <p className="text-neutral-400 text-xs">{h.note}</p>}
                      {h.updatedBy && <p className="text-neutral-600 text-xs">— {h.updatedBy}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hint */}
      {!data && !loading && !error && (
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 text-center">
          <p className="text-neutral-400 text-sm">
            Mã yêu cầu được gửi qua email sau khi bạn tạo yêu cầu bảo hành thành công.<br />
            <span className="text-neutral-600 text-xs mt-1 block">Định dạng: WR-XXXXXXXXXX-XXXXXXXX</span>
          </p>
        </div>
      )}
    </div>
  )
}
