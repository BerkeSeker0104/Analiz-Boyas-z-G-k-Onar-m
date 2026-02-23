import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'
import { useInView } from '../../hooks/useInView.js'
import { UI } from '../../context/LanguageContext.jsx'
import { db } from '../../admin/store/db.js'
import PageHero from '../../components/ui/PageHero.jsx'

export default function ContactPage() {
  return (
    <>
      <PageHero title={UI.contact.title} subtitle={UI.contact.subtitle} breadcrumbs={[{ label: UI.nav.contact }]} />
      <ContactSection />
      <MapSection />
    </>
  )
}

function ContactSection() {
  const [ref, inView] = useInView()
  const s = db.settings.get()
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const contactInfo = [
    { Icon: MapPin, label: UI.contact.address, value: s.address },
    { Icon: Phone, label: UI.contact.phone, value: s.phone, href: `tel:${s.phone}` },
    { Icon: Mail, label: UI.contact.email, value: s.email, href: `mailto:${s.email}` },
    { Icon: Clock, label: UI.contact.hours, value: s.businessHours },
  ]

  return (
    <section ref={ref} className="py-20 px-6 bg-white">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">{UI.contact.title}</h2>
            {contactInfo.map(info => (
              <div key={info.label} className="flex items-start gap-4">
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <info.Icon className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="text-slate-800 font-semibold text-sm">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="text-slate-500 text-sm hover:text-blue-600 transition-colors">{info.value}</a>
                  ) : (
                    <p className="text-slate-500 text-sm">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="bg-blue-50 rounded-xl p-5 mt-8">
              <p className="text-blue-800 text-sm font-medium">{UI.contact.responseTime}</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            {sent ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <CheckCircle size={48} className="text-emerald-500 mx-auto mb-4" />
                <p className="text-emerald-700 font-semibold text-lg">{UI.contact.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{UI.contact.name} *</label>
                    <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{UI.contact.email} *</label>
                    <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{UI.contact.phone}</label>
                    <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{UI.contact.subject} *</label>
                    <select required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                      <option value="">{UI.contact.subjects.select}</option>
                      <option value="Abonelik Bilgisi">{UI.contact.subjects.subscription}</option>
                      <option value="Randevu">{UI.contact.subjects.appointment}</option>
                      <option value="Şikayet / Öneri">{UI.contact.subjects.complaint}</option>
                      <option value="Diğer">{UI.contact.subjects.other}</option>
                    </select>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-1">{UI.contact.message} *</label>
                  <textarea required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={5} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none" />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 hover:shadow-xl flex items-center justify-center gap-2">
                  <Send size={18} /> {UI.contact.send}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function MapSection() {
  return (
    <section className="h-80 bg-slate-100">
      <iframe
        title="Analiz Konum"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49340.0!2d30.53!3d38.73!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c87c4ff8c0bce5%3A0x7e8e4a7e5e5e5e5e!2sAfyonkarahisar!5e0!3m2!1str!2str!4v1700000000000"
        className="w-full h-full border-0"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  )
}
