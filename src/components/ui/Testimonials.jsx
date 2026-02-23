import { Star, Quote } from 'lucide-react'
import { useInView } from '../../hooks/useInView.js'
import { UI } from '../../context/LanguageContext.jsx'

const testimonials = [
  {
    id: 1, name: 'Ahmet Y.',
    role: 'Premium Paket Abonesi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating: 5,
    text: 'Abonelik sistemi hayatımı çok kolaylaştırdı. Randevu alıp aracımı bırakıyorum, tertemiz teslim alıyorum.',
  },
  {
    id: 2, name: 'Fatma Ç.',
    role: 'VIP Paket Abonesi',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    rating: 5,
    text: 'VIP paket gerçekten değer. Sınırsız yıkama hakkıyla aracım her zaman pırıl pırıl. Kesinlikle tavsiye ederim.',
  },
  {
    id: 3, name: 'Mehmet D.',
    role: 'Standart Paket Abonesi',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    rating: 5,
    text: 'Fiyat-performans oranı mükemmel. Online randevu sistemi çok pratik, bekleme derdi yok.',
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView()

  return (
    <section ref={ref} className="bg-white py-28 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <p className="text-blue-600 text-sm font-semibold tracking-widest uppercase mb-3">{UI.testimonials.subtitle}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">{UI.testimonials.title}</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-5 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(tm => (
            <div key={tm.id} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 relative hover:shadow-lg transition-shadow duration-300">
              <Quote size={40} className="text-blue-100 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {[...Array(tm.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic mb-6">&ldquo;{tm.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <img src={tm.avatar} alt={tm.name} className="w-11 h-11 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="text-slate-800 font-semibold text-sm">{tm.name}</p>
                  <p className="text-slate-400 text-xs">{tm.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
