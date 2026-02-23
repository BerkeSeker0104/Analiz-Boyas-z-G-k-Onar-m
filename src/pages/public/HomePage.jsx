import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ChevronDown, UserPlus, Package, Calendar, Check } from 'lucide-react'
import { useInView } from '../../hooks/useInView.js'
import { UI } from '../../context/LanguageContext.jsx'
import { db } from '../../admin/store/db.js'
import Stats from '../../components/ui/Stats.jsx'
import CtaBanner from '../../components/ui/CtaBanner.jsx'
import Testimonials from '../../components/ui/Testimonials.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <PackagesPreview />
      <Stats />
      <CtaBanner />
      <Testimonials />
    </>
  )
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 35%, #1a2744 65%, #0f172a 100%)' }}>
      <img src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/90 via-[#0f172a]/75 to-[#0f172a]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-[#0f172a]/30" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-32">
        <div>
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-[0.25em] uppercase mb-6">{UI.hero.subtitle}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
            {UI.hero.title1}<br />{UI.hero.title2}<br /><span className="text-blue-400">{UI.hero.title3}</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-lg mt-6 leading-relaxed">{UI.hero.desc}</p>
          <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
            <Link to="/paketler" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-2">
              {UI.hero.ctaPackages} <ChevronRight size={18} />
            </Link>
            <Link to="/randevu" className="border-2 border-white/30 hover:border-white/60 text-white font-medium px-8 py-4 rounded-lg transition-all inline-flex items-center gap-2">
              <Calendar size={18} /> {UI.hero.ctaAppointment}
            </Link>
          </div>
        </div>
        <div className="hidden lg:flex flex-col items-end gap-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 w-72">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center"><Package size={20} className="text-white" /></div>
              <div><p className="text-white font-bold text-lg">3 Paket Seçeneği</p><p className="text-blue-200 text-xs">Her bütçeye uygun</p></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[{ n: '499₺', l: 'Standart' }, { n: '899₺', l: 'Premium' }, { n: '1499₺', l: 'VIP' }].map(s => (
                <div key={s.l} className="bg-white/5 rounded-lg p-2 text-center"><p className="text-white font-bold text-sm">{s.n}</p><p className="text-blue-200 text-[10px]">{s.l}</p></div>
              ))}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 w-64">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center"><Check size={20} className="text-white" /></div>
              <div><p className="text-white font-semibold text-sm">Online Randevu</p><p className="text-emerald-300 text-xs">7/24 Randevu Al</p></div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-slate-400 text-xs tracking-widest uppercase">Keşfet</span>
        <ChevronDown size={20} className="text-slate-400" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

function HowItWorks() {
  const [ref, inView] = useInView()
  const steps = UI.howItWorks.steps
  const icons = [UserPlus, Package, Calendar]

  return (
    <section ref={ref} className="bg-white py-28 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <p className="text-blue-600 text-sm font-semibold tracking-widest uppercase mb-3">{UI.howItWorks.subtitle}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">{UI.howItWorks.title}</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-5 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, idx) => {
            const Icon = icons[idx]
            return (
              <div key={idx} className="text-center group">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
                    <Icon className="text-blue-600" size={32} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">{idx + 1}</span>
                </div>
                <h3 className="text-slate-800 font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function PackagesPreview() {
  const [ref, inView] = useInView()
  const [packages, setPackages] = useState([])
  useEffect(() => {
    setPackages(db.packages.getAll().filter(p => p.active).sort((a, b) => a.sortOrder - b.sortOrder))
  }, [])

  return (
    <section ref={ref} className="py-28 px-6" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 50%, #f8fafc 100%)' }}>
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-12">
          <p className="text-blue-600 text-sm font-semibold tracking-widest uppercase mb-3">Abonelik Paketleri</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Size Uygun Paketi Seçin</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-5 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div key={pkg.id} className={`bg-white rounded-2xl border-2 p-8 relative hover:shadow-xl transition-all duration-300 ${idx === 1 ? 'border-blue-600 scale-105' : 'border-slate-200'}`}>
              {idx === 1 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">Popüler</div>
              )}
              <h3 className="text-xl font-bold text-slate-800 mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-black text-blue-600">{pkg.price}</span>
                <span className="text-slate-400 text-sm">₺/ay</span>
              </div>
              <p className="text-slate-400 text-sm mb-6">
                {pkg.washCount === -1 ? 'Sınırsız yıkama' : `Ayda ${pkg.washCount} yıkama`}
              </p>
              <ul className="space-y-3 mb-8">
                {(Array.isArray(pkg.features) ? pkg.features : []).map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                    <Check size={16} className="text-blue-600 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to={`/odeme/${pkg.id}`} className={`block text-center font-semibold py-3 rounded-xl transition-all ${idx === 1 ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white'}`}>
                Paketi Seç
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
