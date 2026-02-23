const styles = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  passive: 'bg-slate-50 text-slate-500 border-slate-200',
  scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
  noshow: 'bg-amber-50 text-amber-700 border-amber-200',
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  refunded: 'bg-orange-50 text-orange-700 border-orange-200',
  expired: 'bg-slate-50 text-slate-500 border-slate-200',
  credit_card: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  cash: 'bg-green-50 text-green-700 border-green-200',
  transfer: 'bg-cyan-50 text-cyan-700 border-cyan-200',
}

const labels = {
  active: 'Aktif',
  passive: 'Pasif',
  scheduled: 'Planlandı',
  completed: 'Tamamlandı',
  cancelled: 'İptal',
  noshow: 'Gelmedi',
  pending: 'Bekliyor',
  refunded: 'İade',
  expired: 'Süresi Dolmuş',
  credit_card: 'Kredi Kartı',
  cash: 'Nakit',
  transfer: 'Havale',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles.passive}`}>
      {labels[status] || status}
    </span>
  )
}
