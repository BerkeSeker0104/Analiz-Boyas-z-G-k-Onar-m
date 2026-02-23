import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { UserPlus, ArrowRight } from 'lucide-react'
import { useCustomerAuth } from '../../context/CustomerAuthContext.jsx'
import PageHero from '../../components/ui/PageHero.jsx'

export default function RegisterPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { register } = useCustomerAuth()
  const [form, setForm] = useState({
    name: '',
    phone: location.state?.phone || '',
    plate: '',
  })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.name.trim()) { setError('Ad soyad gerekli.'); return }
    if (form.phone.length < 10) { setError('Geçerli bir telefon numarası girin.'); return }
    register(form.name, form.phone, form.plate.toUpperCase())
    navigate('/hesabim')
  }

  return (
    <>
      <PageHero title="Kayıt Ol" subtitle="Yeni Hesap" breadcrumbs={[{ label: 'Kayıt Ol' }]} />
      <section className="py-20 px-6 bg-white">
        <div className="max-w-md mx-auto">
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <UserPlus className="text-blue-600" size={28} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Yeni Hesap Oluştur</h2>
                <p className="text-slate-500 text-sm mt-1">Bilgilerinizi girerek hemen üye olun.</p>
              </div>
              {error && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">{error}</div>}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Ad Soyad *</label>
                <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" autoFocus />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Telefon Numarası *</label>
                <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+905XXXXXXXXX" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Araç Plakası</label>
                <input type="text" value={form.plate} onChange={e => setForm(f => ({ ...f, plate: e.target.value.toUpperCase() }))} placeholder="03 ABC 123" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                <p className="text-xs text-slate-400 mt-1">Sonradan da ekleyebilirsiniz.</p>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                Kayıt Ol <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
