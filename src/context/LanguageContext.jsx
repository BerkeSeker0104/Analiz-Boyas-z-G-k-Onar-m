import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang] = useState('tr')

  const t = (obj) => {
    if (!obj) return ''
    if (typeof obj === 'string') return obj
    return obj[lang] || obj.tr || ''
  }

  return (
    <LanguageContext.Provider value={{ lang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)

export const UI = {
  nav: {
    home: 'Ana Sayfa',
    packages: 'Paketler',
    appointment: 'Randevu',
    contact: 'İletişim',
    login: 'Giriş Yap',
    dashboard: 'Hesabım',
    cta: 'Randevu Al',
  },
  hero: {
    subtitle: 'Afyonkarahisar\'ın Güvenilir Oto Yıkama',
    title1: 'Aracın İçin',
    title2: 'En İyi',
    title3: 'Yıkama Deneyimi',
    desc: 'Aylık abonelik paketleriyle aracını her zaman temiz tut. Randevunu al, biz halledelim.',
    ctaPackages: 'Paketleri İncele',
    ctaAppointment: 'Hemen Randevu Al',
  },
  howItWorks: {
    subtitle: 'Nasıl Çalışır?',
    title: '3 Adımda Temiz Araç',
    steps: [
      { title: 'Kayıt Ol', desc: 'Telefon numaranla hızlıca kayıt ol ve plaka bilgini ekle.' },
      { title: 'Paket Seç', desc: 'İhtiyacına uygun aylık abonelik paketini seç ve ödemeni yap.' },
      { title: 'Randevu Al', desc: 'Uygun gün ve saati seç, aracını teslim et, biz halledelim.' },
    ],
  },
  stats: {
    subtitle: 'Rakamlarla Analiz',
    title: 'Güvenilir Hizmet, Kanıtlanmış Kalite',
    customers: 'Mutlu Müşteri',
    washes: 'Aylık Yıkama',
    experience: 'Yıl Tecrübe',
    satisfaction: 'Memnuniyet',
  },
  testimonials: {
    subtitle: 'Müşteri Görüşleri',
    title: 'Müşterilerimiz Ne Diyor?',
  },
  cta: {
    title: 'Aracınız İçin En İyi Bakımı Sunuyoruz',
    desc: 'Aylık abonelik paketlerimizle aracınız her zaman tertemiz. Hemen üye olun, ilk yıkama bizden!',
    button: 'Hemen Abone Ol',
  },
  contact: {
    subtitle: 'İletişim',
    title: 'Bizimle İletişime Geçin',
    name: 'Ad Soyad',
    email: 'E-posta',
    phone: 'Telefon',
    subject: 'Konu',
    message: 'Mesajınız',
    send: 'Mesaj Gönder',
    success: 'Mesajınız başarıyla gönderildi. En kısa sürede dönüş yapacağız.',
    responseTime: 'Mesajınıza 24 saat içinde dönüş yapıyoruz',
    subjects: {
      select: 'Konu Seçiniz',
      subscription: 'Abonelik Bilgisi',
      appointment: 'Randevu',
      complaint: 'Şikayet / Öneri',
      other: 'Diğer',
    },
    address: 'Adres',
    hours: 'Çalışma Saatleri',
  },
  footer: {
    tagline: 'Profesyonel oto yıkama ve bakım hizmetleriyle aracınız her zaman tertemiz.',
    linksTitle: 'Hızlı Bağlantılar',
    contactTitle: 'İletişim',
    rights: 'Tüm hakları saklıdır.',
  },
  notFound: {
    title: 'Sayfa Bulunamadı',
    desc: 'Aradığınız sayfa mevcut değil veya taşınmış olabilir.',
    back: 'Ana Sayfaya Dön',
  },
}
