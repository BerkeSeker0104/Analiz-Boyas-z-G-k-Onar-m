import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { db } from '../../admin/store/db.js'
import PageHero from '../../components/ui/PageHero.jsx'

export default function PackagesPage() {
  const [packages, setPackages] = useState([])
  useEffect(() => {
    setPackages(db.packages.getAll().filter(p => p.active).sort((a, b) => a.sortOrder - b.sortOrder))
  }, [])

  return (
    <>
      <PageHero title="Abonelik Paketleri" subtitle="Paketler" breadcrumbs={[{ label: 'Paketler' }]} />
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800">Size Uygun Paketi Seçin</h2>
            <p className="text-slate-500 mt-2">Tüm paketlere profesyonel ekipman ve malzemelerle hizmet verilmektedir.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div key={pkg.id} className={`bg-white rounded-2xl border-2 p-8 relative hover:shadow-xl transition-all duration-300 ${idx === 1 ? 'border-blue-600 scale-105' : 'border-slate-200'}`}>
                {idx === 1 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">En Popüler</div>
                )}
                <h3 className="text-xl font-bold text-slate-800 mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-black text-blue-600">{pkg.price}</span>
                  <span className="text-slate-400 text-sm">₺/ay</span>
                </div>
                <p className="text-slate-400 text-sm mb-6">
                  {pkg.washCount === -1 ? 'Sınırsız yıkama' : `Ayda ${pkg.washCount} yıkama hakkı`}
                </p>
                <ul className="space-y-3 mb-8">
                  {(Array.isArray(pkg.features) ? pkg.features : []).map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check size={16} className="text-blue-600 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to={`/odeme/${pkg.id}`} className={`block text-center font-semibold py-3 rounded-xl transition-all ${idx === 1 ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white'}`}>
                  Satın Al
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
