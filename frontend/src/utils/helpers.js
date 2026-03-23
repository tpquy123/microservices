export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export const formatDateTime = (dateStr) => {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const formatCurrency = (amount) => {
  if (!amount) return 'N/A'
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount)
}

export const getWarrantyStatusInfo = (status) => {
  const map = {
    Active: { label: 'Còn bảo hành', color: 'text-apple-green', bg: 'bg-apple-green/20', border: 'border-apple-green/30', dot: 'bg-apple-green' },
    Expired: { label: 'Hết bảo hành', color: 'text-apple-red', bg: 'bg-apple-red/20', border: 'border-apple-red/30', dot: 'bg-apple-red' },
    Void: { label: 'Đã hủy', color: 'text-apple-gray', bg: 'bg-apple-gray/20', border: 'border-apple-gray/30', dot: 'bg-apple-gray' },
    Pending: { label: 'Chờ xác nhận', color: 'text-apple-orange', bg: 'bg-apple-orange/20', border: 'border-apple-orange/30', dot: 'bg-apple-orange' },
  }
  return map[status] || map['Pending']
}

export const getRequestStatusInfo = (status) => {
  const map = {
    Submitted: { label: 'Đã gửi yêu cầu', color: 'text-apple-blue', step: 1 },
    Received: { label: 'Đã tiếp nhận', color: 'text-apple-blue', step: 2 },
    Diagnosing: { label: 'Đang chẩn đoán', color: 'text-apple-yellow', step: 3 },
    Repairing: { label: 'Đang sửa chữa', color: 'text-apple-orange', step: 4 },
    'Waiting for Parts': { label: 'Chờ linh kiện', color: 'text-apple-orange', step: 4 },
    Repaired: { label: 'Đã sửa xong', color: 'text-apple-green', step: 5 },
    Completed: { label: 'Hoàn thành', color: 'text-apple-green', step: 6 },
    Rejected: { label: 'Từ chối', color: 'text-apple-red', step: -1 },
    Cancelled: { label: 'Đã hủy', color: 'text-apple-gray', step: -1 },
  }
  return map[status] || { label: status, color: 'text-white', step: 0 }
}

export const getIssueCategoryLabel = (cat) => {
  const map = {
    Screen: 'Màn hình',
    Battery: 'Pin',
    Camera: 'Camera',
    Speaker: 'Loa',
    Microphone: 'Micro',
    'Charging Port': 'Cổng sạc',
    Software: 'Phần mềm',
    'Physical Damage': 'Hư hỏng vật lý',
    Other: 'Khác',
  }
  return map[cat] || cat
}
