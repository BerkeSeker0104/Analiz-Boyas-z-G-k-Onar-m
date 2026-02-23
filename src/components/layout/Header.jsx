import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Car, User, LogIn } from 'lucide-react'
import { UI } from '../../context/LanguageContext.jsx'
import { useCustomerAuth } from '../../context/CustomerAuthContext.jsx'

export default function Header({ isScrolled, menuOpen, setMenuOpen }) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const showTransparent = isHome && !isScrolled
  const { isLoggedIn } = useCustomerAuth()

  const navLinks = [
    { label: UI.nav.home, to: '/' },
    { label: UI.nav.packages, to: '/paketler' },
    { label: UI.nav.appointment, to: '/randevu' },
    { label: UI.nav.contact, to: '/iletisim' },
  ]

  const isActive = (to) => to === '/' ? pathname === '/' : pathname.startsWith(to)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={`transition-all duration-300 ${showTransparent ? 'bg-slate-900/60 backdrop-blur-sm py-4' : 'bg-white/95 backdrop-blur-md shadow-lg py-3'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 ${showTransparent ? 'bg-blue-500/20 border border-blue-400/30' : 'bg-blue-600'}`}>
              <Car size={18} className={showTransparent ? 'text-blue-300' : 'text-white'} />
            </div>
            <div className="flex flex-col leading-none">
              <span className={`text-xl font-black tracking-widest transition-colors duration-300 ${showTransparent ? 'text-white' : 'text-blue-600'}`}>ANALİZ</span>
              <span className={`text-[9px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${showTransparent ? 'text-slate-300' : 'text-slate-400'}`}>Oto Yıkama</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive(link.to)
                    ? showTransparent ? 'text-white bg-white/10' : 'text-blue-600 bg-blue-50'
                    : showTransparent ? 'text-slate-200 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
                {isActive(link.to) && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500" />}
              </Link>
            ))}
            {isLoggedIn ? (
              <Link to="/hesabim" className="ml-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg inline-flex items-center gap-2">
                <User size={16} /> {UI.nav.dashboard}
              </Link>
            ) : (
              <Link to="/giris" className="ml-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg inline-flex items-center gap-2">
                <LogIn size={16} /> {UI.nav.login}
              </Link>
            )}
          </nav>

          <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden p-2 rounded-lg transition-colors ${showTransparent ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'}`} aria-label="Menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav className="bg-white/95 backdrop-blur-md border-t border-slate-100 px-6 py-4 flex flex-col gap-1 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium py-2.5 px-3 rounded-lg transition-colors ${isActive(link.to) ? 'text-blue-600 bg-blue-50' : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'}`}
            >
              {link.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <Link to="/hesabim" onClick={() => setMenuOpen(false)} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg text-center transition-all mt-2 inline-flex items-center justify-center gap-2">
              <User size={16} /> {UI.nav.dashboard}
            </Link>
          ) : (
            <Link to="/giris" onClick={() => setMenuOpen(false)} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg text-center transition-all mt-2 inline-flex items-center justify-center gap-2">
              <LogIn size={16} /> {UI.nav.login}
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
