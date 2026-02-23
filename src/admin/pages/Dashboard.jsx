import { useState, useEffect } from 'react'
import { Users, Calendar, CreditCard, UserCheck, Eye, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { db } from '../store/db.js'
import StatusBadge from '../components/StatusBadge.jsx'

export default function Dashboard() {
  const [stats, setStats] = useState({ activeSubscriptions: 0, todayAppointments: 0, monthlyRevenue: 0, totalCustomers: 0 })
  const [recentAppointments, setRecentAppointments] = useState([])

  useEffect(() => {
    const customers = db.customers.getAll()
    const appointments = db.appointments.getAll()
    const today = new Date().toISOString().split('T')[0]

    setStats({
      activeSubscriptions: customers.filter(c => c.subscriptionId && c.active).length,
      todayAppointments: appointments.filter(a => a.date === today).length,
      monthlyRevenue: db.payments.getMonthlyRevenue(),
      totalCustomers: customers.length,
    })

    const sorted = [...appointments].sort((a, b) => {
      const dateA = a.date + 'T' + a.timeSlot
      const dateB = b.date + 'T' + b.timeSlot
      return dateB.localeCompare(dateA)
    })
    setRecentAppointments(sorted.slice(0, 5))
  }, [])

  const cards = [
    { label: 'Aktif Abonelik', value: stats.activeSubscriptions, icon: UserCheck, color: 'blue', to: '/admin/customers' },
    { label: 'Bugünün Randevuları', value: stats.todayAppointments, icon: Calendar, color: 'emerald', to: '/admin/appointments' },
    { label: 'Aylık Gelir', value: `${stats.monthlyRevenue.toLocaleString('tr-TR')} ₺`, icon: CreditCard, color: 'purple', to: '/admin/payments' },
    { label: 'Toplam Müşteri', value: stats.totalCustomers, icon: Users, color: 'red', to: '/admin/customers' },
  ]

  const colorMap = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600',
  }

  const getCustomerName = (customerId) => {
    const customer = db.customers.getById(customerId)
    return customer?.name || 'Bilinmiyor'
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(card => (
          <Link
            key={card.label}
            to={card.to}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[card.color]}`}>
                <card.icon className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-2xl font-bold text-slate-800">{card.value}</div>
            <div className="text-sm text-slate-500 mt-0.5">{card.label}</div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Son Randevular</h2>
          <Link to="/admin/appointments" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
            Tümünü Gör <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {recentAppointments.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-sm">Henüz randevu kaydı yok.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentAppointments.map(apt => (
              <div key={apt.id} className="px-5 py-3 flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full shrink-0 ${apt.status === 'scheduled' ? 'bg-blue-500' : apt.status === 'completed' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-slate-800 truncate">{getCustomerName(apt.customerId)}</span>
                    <span className="text-xs text-slate-400 shrink-0">{apt.date} {apt.timeSlot}</span>
                  </div>
                  <div className="text-xs text-slate-500 truncate">{apt.plateNumber} — {apt.serviceType}</div>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
