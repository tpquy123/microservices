import { HiCheckCircle, HiXCircle, HiInformationCircle } from 'react-icons/hi'

export default function Alert({ type = 'info', message, className = '' }) {
  const styles = {
    success: {
      bg: 'bg-apple-green/10 border-apple-green/30',
      text: 'text-apple-green',
      Icon: HiCheckCircle,
    },
    error: {
      bg: 'bg-apple-red/10 border-apple-red/30',
      text: 'text-apple-red',
      Icon: HiXCircle,
    },
    info: {
      bg: 'bg-apple-blue/10 border-apple-blue/30',
      text: 'text-apple-blue',
      Icon: HiInformationCircle,
    },
  }
  const s = styles[type] || styles.info
  const { Icon } = s
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border ${s.bg} animate-fade-in ${className}`}>
      <Icon className={`${s.text} flex-shrink-0 mt-0.5`} size={18} />
      <p className={`${s.text} text-sm leading-relaxed`}>{message}</p>
    </div>
  )
}
