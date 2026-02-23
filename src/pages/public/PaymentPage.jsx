import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CreditCard, Lock, CheckCircle } from 'lucide-react'
import { useCustomerAuth } from '../../context/CustomerAuthContext.jsx'
import { db } from '../../admin/store/db.js'
import PageHero from '../../components/ui/PageHero.jsx'

export default function PaymentPage() {
  const { packageId } = useParams()
  const { customer, isLoggedIn, refreshCustomer } = useCustomerAuth()
  const navigate = useNavigate()
  const [pkg, setPkg] = useState(null)
  const [form, setForm] = useState({ cardNumber: '', expiry: '', cvv: '', cardHolder: '' })
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isLoggedIn) { navigate('/giris'); return }
    const p = db.packages.getById(packageId)
    if (p) setPkg(p)
    else navigate('/paketler')
  }, [isLoggedIn, packageId, navigate])

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length > 2) return digits.slice(0, 2) + '/' + digits.slice(2)
    return digits
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (form.cardNumber.replace(/\s/g, '').length < 16) { setError('Kart numarası 16 haneli olmalıdır.'); return }
    if (form.expiry.length < 5) { setError('Son kullanma tarihi gerekli.'); return }
    if (form.cvv.length < 3) { setError('CVV 3 haneli olmalıdır.'); return }
    if (!form.cardHolder.trim()) { setError('Kart sahibi adı gerekli.'); return }

    // Create payment record
    db.payments.create({
      customerId: customer.id,
      amount: pkg.price,
      date: new Date().toISOString(),
      method: 'credit_card',
      status: 'completed',
      packageName: pkg.name,
    })

    // Update customer subscription
    db.customers.update(customer.id, {
      subscriptionId: pkg.id,
      subscriptionStart: new Date().toISOString().split('T')[0],
      remainingWashes: pkg.washCount,
    })

    refreshCustomer()
    setSuccess(true)
  }

  if (!isLoggedIn || !pkg) return null

  return (
    <>
      <PageHero title="Ödeme" subtitle="Güvenli Ödeme" breadcrumbs={[{ label: 'Paketler', to: '/paketler' }, { label: 'Ödeme' }]} />
      <section className="py-12 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
              <CheckCircle size={48} className="text-emerald-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-emerald-800 mb-2">Ödeme Başarılı!</h2>
              <p className="text-emerald-600 mb-2">{pkg.name} aboneliğiniz aktif edildi.</p>
              <p className="text-emerald-500 text-sm mb-6">Yıkama hakkınız: {pkg.washCount === -1 ? 'Sınırsız' : pkg.washCount}</p>
              <button onClick={() => navigate('/hesabim')} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-all">
                Hesabıma Git
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Package Summary */}
              <div className="lg:col-span-2">
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 sticky top-24">
                  <h3 className="font-bold text-blue-800 text-lg mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-black text-blue-600">{pkg.price}</span>
                    <span className="text-blue-400 text-sm">₺/ay</span>
                  </div>
                  <ul className="space-y-2">
                    {(Array.isArray(pkg.features) ? pkg.features : []).map((f, i) => (
                      <li key={i} className="text-blue-700 text-sm flex items-center gap-2">
                        <CheckCircle size={14} className="text-blue-500" /> {f}
                      </li>
                    ))}
                  </ul>
                  <p className="text-blue-500 text-xs mt-4">
                    {pkg.washCount === -1 ? 'Sınırsız yıkama hakkı' : `Ayda ${pkg.washCount} yıkama hakkı`}
                  </p>
                </div>
              </div>

              {/* Payment Form */}
              <div className="lg:col-span-3">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-amber-700 text-xs flex items-center gap-2">
                  <Lock size={14} /> Demo mod — gerçek ödeme yapılmaz, herhangi bir bilgi girebilirsiniz.
                </div>
                <form onSubmit={handleSubmit} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard size={20} className="text-slate-600" />
                    <h3 className="font-semibold text-slate-800">Kart Bilgileri</h3>
                  </div>
                  {error && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">{error}</div>}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Kart Numarası</label>
                    <input
                      type="text"
                      value={form.cardNumber}
                      onChange={e => setForm(f => ({ ...f, cardNumber: formatCardNumber(e.target.value) }))}
                      placeholder="1234 5678 9012 3456"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white tracking-wider"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Son Kullanma</label>
                      <input
                        type="text"
                        value={form.expiry}
                        onChange={e => setForm(f => ({ ...f, expiry: formatExpiry(e.target.value) }))}
                        placeholder="MM/YY"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">CVV</label>
                      <input
                        type="text"
                        value={form.cvv}
                        onChange={e => setForm(f => ({ ...f, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) }))}
                        placeholder="123"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Kart Sahibi</label>
                    <input
                      type="text"
                      value={form.cardHolder}
                      onChange={e => setForm(f => ({ ...f, cardHolder: e.target.value.toUpperCase() }))}
                      placeholder="AD SOYAD"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white uppercase"
                    />
                  </div>
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-2">
                    <Lock size={16} /> {pkg.price} ₺ Öde
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
