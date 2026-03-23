import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { createWarrantyRequest, lookupWarranty } from '../api/warrantyApi'
import Alert from '../components/Alert'
import Spinner from '../components/Spinner'
import { HiShieldCheck } from 'react-icons/hi'

const ISSUE_CATEGORIES = [
  { value: 'Screen', label: '📱 Màn hình' },
  { value: 'Battery', label: '🔋 Pin' },
  { value: 'Camera', label: '📷 Camera' },
  { value: 'Speaker', label: '🔊 Loa' },
  { value: 'Microphone', label: '🎤 Micro' },
  { value: 'Charging Port', label: '⚡ Cổng sạc' },
  { value: 'Software', label: '💻 Phần mềm' },
  { value: 'Physical Damage', label: '💥 Hư vật lý' },
  { value: 'Other', label: '❓ Khác' },
]

const INITIAL_FORM = {
  imei: '', issueCategory: '', issueDescription: '',
  contactName: '', contactPhone: '', contactEmail: '',
}

export default function WarrantyRequest() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ ...INITIAL_FORM, imei: searchParams.get('imei') || '' })
  const [loading, setLoading] = useState(false)
  const [validating, setValidating] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)
  const [productInfo, setProductInfo] = useState(null)

  useEffect(() => {
    const imei = searchParams.get('imei')
    if (imei) {
      setValidating(true)
      lookupWarranty(imei)
        .then((res) => setProductInfo(res.data))
        .catch(() => {})
        .finally(() => setValidating(false))
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleIMEIBlur = async () => {
    if (!form.imei.trim()) return
    setValidating(true)
    setProductInfo(null)
    try {
      const res = await lookupWarranty(form.imei.trim())
      setProductInfo(res.data)
    } catch {
      setProductInfo(null)
    } finally {
      setValidating(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.imei || !form.issueCategory || !form.issueDescription || !form.contactName || !form.contactPhone) {
      setError('Vui lòng điền đầy đủ các trường bắt buộc (*).')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await createWarrantyRequest(form)
      setSuccess(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-10 text-center">
          <div className="w-20 h-20 bg-apple-green/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-apple-green/30">
            <HiShieldCheck className="text-apple-green" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Yêu cầu đã gửi thành công!</h2>
          <p className="text-neutral-400 mb-6">Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
          <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-4 mb-8 text-left">
            <p className="text-neutral-400 text-sm mb-1">Mã yêu cầu bảo hành</p>
            <p className="text-white font-mono text-lg font-semibold">{success.requestCode}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate(`/track?code=${success.requestCode}`)}
              className="btn-primary"
            >
              📍 Theo dõi yêu cầu
            </button>
            <button onClick={() => { setSuccess(null); setForm(INITIAL_FORM) }} className="btn-secondary">
              Gửi yêu cầu khác
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Gửi yêu cầu bảo hành</h1>
        <p className="text-neutral-400">Mô tả sự cố và chúng tôi sẽ hỗ trợ bạn nhanh nhất có thể</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* IMEI */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-5">Thông tin thiết bị</h2>
          <div>
            <label className="label">IMEI *</label>
            <input
              name="imei"
              value={form.imei}
              onChange={handleChange}
              onBlur={handleIMEIBlur}
              placeholder="Nhập IMEI thiết bị (15 chữ số)"
              className="input-field"
            />
            <p className="text-neutral-500 text-xs mt-1">Tìm IMEI trong Cài đặt &gt; Giới thiệu &gt; IMEI</p>
          </div>
          {validating && <div className="mt-3 flex items-center gap-2 text-neutral-400 text-sm"><span className="w-4 h-4 border-2 border-neutral-600 border-t-white rounded-full animate-spin block" /> Đang xác minh...</div>}
          {productInfo && !validating && (
            <div className="mt-3 p-3 rounded-xl bg-apple-green/10 border border-apple-green/30 text-apple-green text-sm">
              ✅ {productInfo.product?.productName} · {productInfo.warranty?.status === 'Active' ? 'Còn bảo hành' : 'Hết bảo hành'}
            </div>
          )}
        </div>

        {/* Issue */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-5">Mô tả sự cố</h2>
          <div className="mb-4">
            <label className="label">Loại sự cố *</label>
            <div className="grid grid-cols-3 gap-2">
              {ISSUE_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, issueCategory: cat.value }))}
                  className={`p-3 rounded-xl text-sm border transition-all duration-200 text-left ${
                    form.issueCategory === cat.value
                      ? 'bg-white text-black border-white font-medium'
                      : 'bg-neutral-900 border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Mô tả chi tiết *</label>
            <textarea
              name="issueDescription"
              value={form.issueDescription}
              onChange={handleChange}
              rows={4}
              placeholder="Mô tả chi tiết sự cố bạn đang gặp phải (khi nào xảy ra, triệu chứng cụ thể...)"
              className="input-field resize-none"
            />
          </div>
        </div>

        {/* Contact */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-5">Thông tin liên hệ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Họ tên *</label>
              <input name="contactName" value={form.contactName} onChange={handleChange} placeholder="Nguyễn Văn A" className="input-field" />
            </div>
            <div>
              <label className="label">Số điện thoại *</label>
              <input name="contactPhone" value={form.contactPhone} onChange={handleChange} placeholder="09xxxxxxxx" className="input-field" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Email</label>
              <input name="contactEmail" value={form.contactEmail} onChange={handleChange} type="email" placeholder="email@gmail.com" className="input-field" />
            </div>
          </div>
        </div>

        {error && <Alert type="error" message={error} />}

        <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              Đang gửi yêu cầu...
            </span>
          ) : '🚀 Gửi yêu cầu bảo hành'}
        </button>
      </form>
    </div>
  )
}
