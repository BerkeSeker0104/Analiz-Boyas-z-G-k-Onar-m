const uid = () => crypto.randomUUID()

export const seedSettings = {
  phone: '+90 272 123 4567',
  email: 'info@analizboyasiz.com',
  address: 'Merkez, Afyonkarahisar, Türkiye',
  whatsapp: '+905551234567',
  businessHours: 'Pzt–Cum: 08:00 – 19:00, Cmt: 09:00 – 17:00',
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
  },
  logoUrl: '',
  faviconUrl: '',
  companyName: 'Analiz Boyasız Göçük Onarım',
}

export const seedLanguages = {
  tr: { active: true, label: 'Türkçe' },
  en: { active: false, label: 'English' },
}

// Customer IDs
const cust1Id = uid()
const cust2Id = uid()
const cust3Id = uid()
const cust4Id = uid()
const cust5Id = uid()
const cust6Id = uid()

// Package IDs
const pkg1Id = uid()
const pkg2Id = uid()
const pkg3Id = uid()

export const seedPackages = [
  {
    id: pkg1Id, name: 'Standart Paket', price: 499, washCount: 4,
    duration: 30, features: ['Dış yıkama', 'Kurulama'],
    sortOrder: 0, active: true,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: pkg2Id, name: 'Premium Paket', price: 899, washCount: 8,
    duration: 30, features: ['Dış yıkama', 'İç temizlik', 'Kurulama', 'Parfüm'],
    sortOrder: 1, active: true,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: pkg3Id, name: 'VIP Paket', price: 1499, washCount: -1,
    duration: 30, features: ['Sınırsız yıkama', 'İç temizlik', 'Motor yıkama', 'Pasta cila', 'Parfüm'],
    sortOrder: 2, active: true,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
]

export const seedCustomers = [
  {
    id: cust1Id, name: 'Ahmet Yılmaz', phone: '+905551112233',
    plates: ['03 ABC 123'], subscriptionId: pkg2Id, subscriptionStart: '2026-02-01',
    remainingWashes: 5, registeredAt: '2025-12-01T10:00:00Z', active: true,
    createdAt: '2025-12-01T10:00:00Z', updatedAt: new Date().toISOString(),
  },
  {
    id: cust2Id, name: 'Mehmet Demir', phone: '+905552223344',
    plates: ['03 DEF 456', '03 GHI 789'], subscriptionId: pkg3Id, subscriptionStart: '2026-01-15',
    remainingWashes: -1, registeredAt: '2025-11-15T14:00:00Z', active: true,
    createdAt: '2025-11-15T14:00:00Z', updatedAt: new Date().toISOString(),
  },
  {
    id: cust3Id, name: 'Ayşe Kaya', phone: '+905553334455',
    plates: ['03 JKL 012'], subscriptionId: pkg1Id, subscriptionStart: '2026-02-10',
    remainingWashes: 2, registeredAt: '2026-01-05T09:00:00Z', active: true,
    createdAt: '2026-01-05T09:00:00Z', updatedAt: new Date().toISOString(),
  },
  {
    id: cust4Id, name: 'Fatma Çelik', phone: '+905554445566',
    plates: ['03 MNO 345'], subscriptionId: null, subscriptionStart: null,
    remainingWashes: 0, registeredAt: '2026-01-20T11:30:00Z', active: true,
    createdAt: '2026-01-20T11:30:00Z', updatedAt: new Date().toISOString(),
  },
  {
    id: cust5Id, name: 'Ali Öztürk', phone: '+905555556677',
    plates: ['03 PRS 678', '03 TUV 901'], subscriptionId: pkg2Id, subscriptionStart: '2026-02-05',
    remainingWashes: 7, registeredAt: '2025-10-10T08:00:00Z', active: true,
    createdAt: '2025-10-10T08:00:00Z', updatedAt: new Date().toISOString(),
  },
  {
    id: cust6Id, name: 'Hasan Yıldız', phone: '+905556667788',
    plates: ['03 WXY 234'], subscriptionId: null, subscriptionStart: null,
    remainingWashes: 0, registeredAt: '2026-02-15T16:00:00Z', active: false,
    createdAt: '2026-02-15T16:00:00Z', updatedAt: new Date().toISOString(),
  },
]

export const seedPlates = [
  { id: uid(), plateNumber: '03 ABC 123', customerId: cust1Id, brand: 'Toyota', model: 'Corolla', color: 'Beyaz', year: 2020, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), plateNumber: '03 DEF 456', customerId: cust2Id, brand: 'Honda', model: 'Civic', color: 'Siyah', year: 2021, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), plateNumber: '03 GHI 789', customerId: cust2Id, brand: 'Volkswagen', model: 'Golf', color: 'Gri', year: 2019, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), plateNumber: '03 JKL 012', customerId: cust3Id, brand: 'Renault', model: 'Clio', color: 'Kırmızı', year: 2022, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), plateNumber: '03 MNO 345', customerId: cust4Id, brand: 'Fiat', model: 'Egea', color: 'Mavi', year: 2023, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), plateNumber: '03 PRS 678', customerId: cust5Id, brand: 'Hyundai', model: 'i20', color: 'Beyaz', year: 2021, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), plateNumber: '03 TUV 901', customerId: cust5Id, brand: 'BMW', model: '3 Serisi', color: 'Siyah', year: 2020, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), plateNumber: '03 WXY 234', customerId: cust6Id, brand: 'Mercedes', model: 'C180', color: 'Gümüş', year: 2018, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const seedAppointments = [
  { id: uid(), customerId: cust1Id, plateNumber: '03 ABC 123', date: '2026-02-24', timeSlot: '10:00', status: 'scheduled', serviceType: 'Dış Yıkama', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust2Id, plateNumber: '03 DEF 456', date: '2026-02-24', timeSlot: '11:00', status: 'scheduled', serviceType: 'Komple Yıkama', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust3Id, plateNumber: '03 JKL 012', date: '2026-02-24', timeSlot: '14:00', status: 'scheduled', serviceType: 'İç Temizlik', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust5Id, plateNumber: '03 PRS 678', date: '2026-02-23', timeSlot: '09:00', status: 'completed', serviceType: 'Dış Yıkama', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust1Id, plateNumber: '03 ABC 123', date: '2026-02-22', timeSlot: '15:00', status: 'completed', serviceType: 'Komple Yıkama', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust2Id, plateNumber: '03 GHI 789', date: '2026-02-25', timeSlot: '10:30', status: 'scheduled', serviceType: 'Motor Yıkama', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const seedPayments = [
  { id: uid(), customerId: cust1Id, amount: 899, date: '2026-02-01T10:00:00Z', method: 'credit_card', status: 'completed', packageName: 'Premium Paket', createdAt: '2026-02-01T10:00:00Z', updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust2Id, amount: 1499, date: '2026-01-15T14:00:00Z', method: 'credit_card', status: 'completed', packageName: 'VIP Paket', createdAt: '2026-01-15T14:00:00Z', updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust3Id, amount: 499, date: '2026-02-10T09:00:00Z', method: 'credit_card', status: 'completed', packageName: 'Standart Paket', createdAt: '2026-02-10T09:00:00Z', updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust5Id, amount: 899, date: '2026-02-05T08:00:00Z', method: 'cash', status: 'completed', packageName: 'Premium Paket', createdAt: '2026-02-05T08:00:00Z', updatedAt: new Date().toISOString() },
  { id: uid(), customerId: cust4Id, amount: 499, date: '2026-02-18T11:00:00Z', method: 'credit_card', status: 'pending', packageName: 'Standart Paket', createdAt: '2026-02-18T11:00:00Z', updatedAt: new Date().toISOString() },
]
