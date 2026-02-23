import { Users, Droplets, Award, ThumbsUp } from 'lucide-react'
import { useInView } from '../../hooks/useInView.js'
import { useCountUp } from '../../hooks/useCountUp.js'
import { UI } from '../../context/LanguageContext.jsx'

const statsData = [
  { value: 500, suffix: '+', label: UI.stats.customers, Icon: Users },
  { value: 2000, suffix: '+', label: UI.stats.washes, Icon: Droplets },
  { value: 8, suffix: '', label: UI.stats.experience, Icon: Award },
  { value: 98, suffix: '%', label: UI.stats.satisfaction, Icon: ThumbsUp },
]

function StatCard({ stat, inView }) {
  const count = useCountUp(stat.value, inView)
  return (
    <div className="text-center group">
      <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500 transition-all duration-300">
        <stat.Icon size={28} className="text-blue-300 group-hover:text-white transition-colors duration-300" />
      </div>
      <div className="text-4xl md:text-5xl font-black text-white">{count}{stat.suffix}</div>
      <p className="text-blue-200 font-medium mt-2 text-sm">{stat.label}</p>
    </div>
  )
}

export default function Stats() {
  const [ref, inView] = useInView(0.3)

  return (
    <section ref={ref} className="relative py-24 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)' }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.5) 0%, transparent 60%)' }} />
      <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">{UI.stats.subtitle}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{UI.stats.title}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {statsData.map(stat => (
            <StatCard key={stat.label} stat={stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
