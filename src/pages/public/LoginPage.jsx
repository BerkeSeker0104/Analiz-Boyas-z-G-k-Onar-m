import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Phone, KeyRound, ArrowRight } from 'lucide-react'
import { useCustomerAuth } from '../../context/CustomerAuthContext.jsx'
import PageHero from '../../components/ui/PageHero.jsx'

export default function LoginPage() {
  const [step, setStep] = useState('phone') // phone | otp
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const { login } = useCustomerAuth()
  const navigate = useNavigate()

  const handleSendOtp = (e) => {
    e.preventDefault()
    setError('')
    if (phone.length < 10) {
      setError('Geçerli bir telefon numarası girin.')
      return
    }
    setStep('otp')
  }

  const handleVerifyOtp = (e) => {
    e.preventDefault()
    setError('')
    if (otp.length < 4) {
      setError('4 haneli doğrulama kodunu girin.')
      return
    }
    const result = login(phone)
    if (result.success) {
      navigate('/hesabim')
    } else if (result.notFound) {
      navigate('/kayit', { state: { phone } })
    }
  }

  return (
    <>
      <PageHero title="Giriş Yap" subtitle="Hesabım" breadcrumbs={[{ label: 'Giriş Yap' }]} />
      <section className="py-20 px-6 bg-white">
        <div className="max-w-md mx-auto">
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
            {step === 'phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Phone className="text-blue-600" size={28} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">Telefon ile Giriş</h2>
                  <p className="text-slate-500 text-sm mt-1">Telefon numaranızı girin, size doğrulama kodu gönderelim.</p>
                </div>
                {error && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">{error}</div>}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Telefon Numarası</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+905XXXXXXXXX"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    autoFocus
                  />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                  Kod Gönder <ArrowRight size={16} />
                </button>
                <p className="text-xs text-slate-400 text-center">Hesabınız yoksa kayıt sayfasına yönlendirileceksiniz.</p>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <KeyRound className="text-blue-600" size={28} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">Doğrulama Kodu</h2>
                  <p className="text-slate-500 text-sm mt-1">{phone} numarasına gönderilen 4 haneli kodu girin.</p>
                </div>
                {error && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">{error}</div>}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-amber-700 text-xs">
                  Demo mod: Herhangi bir 4 haneli kod girin (örn: 1234)
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Doğrulama Kodu</label>
                  <input
                    type="text"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="1234"
                    maxLength={4}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-center text-2xl tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    autoFocus
                  />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                  Doğrula ve Giriş Yap <ArrowRight size={16} />
                </button>
                <button type="button" onClick={() => setStep('phone')} className="w-full text-slate-500 text-sm hover:text-blue-600 transition-colors">
                  Numarayı Değiştir
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
