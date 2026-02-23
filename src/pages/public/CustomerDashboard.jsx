import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Package, Calendar, CreditCard, Car, Plus, X, LogOut, Check } from 'lucide-react'
import { useCustomerAuth } from '../../context/CustomerAuthContext.jsx'
import { db } from '../../admin/store/db.js'
import PageHero from '../../components/ui/PageHero.jsx'

export default function CustomerDashboard() {
  const { customer, isLoggedIn, logout, refreshCustomer } = useCustomerAuth()
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState([])
  const [payments, setPayments] = useState([])
  const [currentPkg, setCurrentPkg] = useState(null)
  const [newPlate, setNewPlate] = useState('')
  const [showPlateInput, setShowPlateInput] = useState(false)

  useEffect(() => {
    if (!isLoggedIn) { navigate('/giris'); return }
    setAppointments(db.appointments.getByCustomer(customer.id).sort((a, b) => (b.date + b.timeSlot).localeCompare(a.date + a.timeSlot)))
    setPayments(db.payments.getByCustomer(customer.id).sort((a, b) => new Date(b.date) - new Date(a.date)))
    if (customer.subscriptionId) {
      setCurrentPkg(db.packages.getById(customer.subscriptionId))
    }
  }, [isLoggedIn, customer, navigate])

  if (!isLoggedIn || !customer) return null

  const handleAddPlate = () => {
    if (!newPlate.trim()) return
    const updatedPlates = [...(customer.plates || []), newPlate.toUpperCase()]
    db.customers.update(customer.id, { plates: updatedPlates })
    db.plates.create({ plateNumber: newPlate.toUpperCase(), customerId: customer.id, brand: '', model: '', color: '', year: new Date().getFullYear() })
    refreshCustomer()
    setNewPlate('')
    setShowPlateInput(false)
  }

  const handleRemovePlate = (plate) => {
    const updatedPlates = (customer.plates || []).filter(p => p !== plate)
    db.customers.update(customer.id, { plates: updatedPlates })
    refreshCustomer()
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const statusLabels = { scheduled: 'Planlandı', completed: 'Tamamlandı', cancelled: 'İptal', noshow: 'Gelmedi' }
  const statusColors = { scheduled: 'bg-blue-100 text-blue-700', completed: 'bg-emerald-100 text-emerald-700', cancelled: 'bg-red-100 text-red-700', noshow: 'bg-amber-100 text-amber-700' }

  return (
    <>
      <PageHero title="Hesabım" subtitle="Hoş geldin" breadcrumbs={[{ label: 'Hesabım' }]} />
      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">{customer.name}</h2>
              <p className="text-slate-500 text-sm">{customer.phone}</p>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition-colors">
              <LogOut size={16} /> Çıkış Yap
            </button>
          </div>

          {/* Subscription */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><Package size={18} className="text-blue-600" /> Abonelik</h3>
            {currentPkg ? (
              <div className="bg-blue-50 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-blue-800 font-bold text-lg">{currentPkg.name}</p>
                  <p className="text-blue-600 text-sm">{currentPkg.price} ₺/ay</p>
                  <p className="text-blue-500 text-xs mt-1">
                    Kalan yıkama: {customer.remainingWashes === -1 ? 'Sınırsız' : customer.remainingWashes}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full">
                    <Check size={12} /> Aktif
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-slate-400 mb-4">Henüz aktif bir aboneliğiniz yok.</p>
                <Link to="/paketler" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all">
                  Paketleri İncele
                </Link>
              </div>
            )}
          </div>

          {/* Plates */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><Car size={18} className="text-blue-600" /> Araçlarım</h3>
            <div className="space-y-2">
              {(customer.plates || []).map(plate => (
                <div key={plate} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                  <span className="font-mono font-bold text-slate-700">{plate}</span>
                  <button onClick={() => handleRemovePlate(plate)} className="text-red-400 hover:text-red-600 transition-colors">
                    <X size={16} />
                  </button>
                </div>
              ))}
              {showPlateInput ? (
                <div className="flex gap-2">
                  <input type="text" value={newPlate} onChange={e => setNewPlate(e.target.value.toUpperCase())} placeholder="03 ABC 123" className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" autoFocus />
                  <button onClick={handleAddPlate} className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">Ekle</button>
                  <button onClick={() => setShowPlateInput(false)} className="px-3 py-2.5 text-slate-500 hover:text-slate-700"><X size={16} /></button>
                </div>
              ) : (
                <button onClick={() => setShowPlateInput(true)} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors mt-2">
                  <Plus size={16} /> Plaka Ekle
                </button>
              )}
            </div>
          </div>

          {/* Appointments */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2"><Calendar size={18} className="text-blue-600" /> Randevularım</h3>
              <Link to="/randevu" className="text-sm text-blue-600 hover:text-blue-700 font-medium">+ Yeni Randevu</Link>
            </div>
            {appointments.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">Henüz randevunuz yok.</p>
            ) : (
              <div className="space-y-2">
                {appointments.slice(0, 5).map(apt => (
                  <div key={apt.id} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                    <div>
                      <span className="font-medium text-sm text-slate-800">{apt.date} — {apt.timeSlot}</span>
                      <span className="text-slate-400 text-xs ml-2">{apt.plateNumber} / {apt.serviceType}</span>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusColors[apt.status] || 'bg-slate-100 text-slate-500'}`}>
                      {statusLabels[apt.status] || apt.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payments */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><CreditCard size={18} className="text-blue-600" /> Ödeme Geçmişi</h3>
            {payments.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">Henüz ödeme kaydı yok.</p>
            ) : (
              <div className="space-y-2">
                {payments.slice(0, 5).map(pmt => (
                  <div key={pmt.id} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                    <div>
                      <span className="font-medium text-sm text-slate-800">{pmt.packageName}</span>
                      <span className="text-slate-400 text-xs ml-2">{new Date(pmt.date).toLocaleDateString('tr-TR')}</span>
                    </div>
                    <span className="font-bold text-slate-700">{pmt.amount} ₺</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
