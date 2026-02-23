import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Car, Instagram, Facebook } from 'lucide-react'
import { UI } from '../../context/LanguageContext.jsx'
import { db } from '../../admin/store/db.js'

export default function Footer() {
  const s = db.settings.get()

  return (
    <footer className="bg-slate-900 text-white wave-divider" style={{ marginTop: '60px' }}>
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Car size={20} className="text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-widest text-blue-400">ANALİZ</span>
                <span className="text-[9px] tracking-[0.2em] uppercase text-slate-500">Oto Yıkama</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">{UI.footer.tagline}</p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: 'Instagram', url: s.social?.instagram },
                { Icon: Facebook, label: 'Facebook', url: s.social?.facebook },
              ].map(({ Icon, label, url }) => (
                <a key={label} href={url || '#'} target={url ? '_blank' : undefined} rel="noopener noreferrer" aria-label={label} className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-200 text-slate-400 hover:text-white">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">{UI.footer.linksTitle}</h4>
            <ul className="space-y-2.5">
              {[
                { label: UI.nav.home, to: '/' },
                { label: UI.nav.packages, to: '/paketler' },
                { label: UI.nav.appointment, to: '/randevu' },
                { label: UI.nav.contact, to: '/iletisim' },
              ].map(link => (
                <li key={link.to}><Link to={link.to} className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">{UI.footer.contactTitle}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin size={15} className="text-blue-400 mt-0.5 shrink-0" />
                <span>{s.address}</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone size={15} className="text-blue-400 shrink-0" /> {s.phone}
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail size={15} className="text-blue-400 shrink-0" /> {s.email}
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Clock size={15} className="text-blue-400 shrink-0" /> {s.businessHours}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">&copy; {new Date().getFullYear()} Analiz Boyasız Göçük Onarım. {UI.footer.rights}</p>
          <p className="text-slate-600 text-xs">BeCode Studio</p>
        </div>
      </div>
    </footer>
  )
}
