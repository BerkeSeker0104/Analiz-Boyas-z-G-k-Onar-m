import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { initializeIfNeeded } from './admin/store/db.js'
import PublicLayout from './components/layout/PublicLayout.jsx'
import HomePage from './pages/public/HomePage.jsx'
import PackagesPage from './pages/public/PackagesPage.jsx'
import LoginPage from './pages/public/LoginPage.jsx'
import RegisterPage from './pages/public/RegisterPage.jsx'
import CustomerDashboard from './pages/public/CustomerDashboard.jsx'
import AppointmentBooking from './pages/public/AppointmentBooking.jsx'
import PaymentPage from './pages/public/PaymentPage.jsx'
import ContactPage from './pages/public/ContactPage.jsx'
import NotFoundPage from './pages/public/NotFoundPage.jsx'
import AdminRoot from './admin/index.jsx'

initializeIfNeeded()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/paketler" element={<PackagesPage />} />
            <Route path="/giris" element={<LoginPage />} />
            <Route path="/kayit" element={<RegisterPage />} />
            <Route path="/hesabim" element={<CustomerDashboard />} />
            <Route path="/randevu" element={<AppointmentBooking />} />
            <Route path="/odeme/:packageId" element={<PaymentPage />} />
            <Route path="/iletisim" element={<ContactPage />} />
          </Route>
          <Route path="/admin/*" element={<AdminRoot />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
