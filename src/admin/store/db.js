import {
  seedSettings, seedLanguages, seedCustomers, seedPackages,
  seedAppointments, seedPayments, seedPlates,
} from './seedData.js'

const KEYS = {
  auth: 'carwash_auth',
  password: 'carwash_admin_password',
  settings: 'carwash_settings',
  languages: 'carwash_languages',
  customers: 'carwash_customers',
  packages: 'carwash_packages',
  appointments: 'carwash_appointments',
  payments: 'carwash_payments',
  plates: 'carwash_plates',
  customerAuth: 'carwash_customer_auth',
  initialized: 'carwash_initialized',
}

function get(key) {
  try { return JSON.parse(localStorage.getItem(key)) }
  catch { return null }
}

function set(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function crudFor(key) {
  return {
    getAll: () => get(key) ?? [],
    getById: (id) => (get(key) ?? []).find(item => item.id === id) ?? null,
    create: (data) => {
      const items = get(key) ?? []
      const now = new Date().toISOString()
      const item = { ...data, id: data.id || crypto.randomUUID(), createdAt: now, updatedAt: now }
      items.push(item)
      set(key, items)
      return item
    },
    update: (id, data) => {
      const items = get(key) ?? []
      const idx = items.findIndex(item => item.id === id)
      if (idx === -1) return null
      items[idx] = { ...items[idx], ...data, updatedAt: new Date().toISOString() }
      set(key, items)
      return items[idx]
    },
    delete: (id) => {
      const items = (get(key) ?? []).filter(item => item.id !== id)
      set(key, items)
    },
    setAll: (items) => set(key, items),
  }
}

export const db = {
  settings: {
    get: () => get(KEYS.settings) ?? seedSettings,
    set: (data) => set(KEYS.settings, data),
  },
  languages: {
    get: () => get(KEYS.languages) ?? seedLanguages,
    set: (data) => set(KEYS.languages, data),
  },
  customers: {
    ...crudFor(KEYS.customers),
    getByPhone: (phone) => (get(KEYS.customers) ?? []).find(c => c.phone === phone) ?? null,
  },
  packages: crudFor(KEYS.packages),
  appointments: {
    ...crudFor(KEYS.appointments),
    getByDate: (date) => (get(KEYS.appointments) ?? []).filter(a => a.date === date),
    getByCustomer: (customerId) => (get(KEYS.appointments) ?? []).filter(a => a.customerId === customerId),
    getTodayCount: () => {
      const today = new Date().toISOString().split('T')[0]
      return (get(KEYS.appointments) ?? []).filter(a => a.date === today && a.status === 'scheduled').length
    },
  },
  payments: {
    ...crudFor(KEYS.payments),
    getByCustomer: (customerId) => (get(KEYS.payments) ?? []).filter(p => p.customerId === customerId),
    getMonthlyRevenue: () => {
      const now = new Date()
      const year = now.getFullYear()
      const month = now.getMonth()
      return (get(KEYS.payments) ?? [])
        .filter(p => {
          const d = new Date(p.date)
          return d.getFullYear() === year && d.getMonth() === month && p.status === 'completed'
        })
        .reduce((sum, p) => sum + p.amount, 0)
    },
  },
  plates: {
    ...crudFor(KEYS.plates),
    getByPlate: (plateNumber) => (get(KEYS.plates) ?? []).find(p => p.plateNumber === plateNumber) ?? null,
    getByCustomer: (customerId) => (get(KEYS.plates) ?? []).filter(p => p.customerId === customerId),
  },
  customerAuth: {
    getSession: () => get(KEYS.customerAuth),
    setSession: (data) => set(KEYS.customerAuth, data),
    clearSession: () => localStorage.removeItem(KEYS.customerAuth),
  },
  auth: {
    getPassword: () => get(KEYS.password) ?? '123456',
    setPassword: (p) => set(KEYS.password, p),
    getToken: () => get(KEYS.auth),
    setToken: (t) => set(KEYS.auth, t),
    clearToken: () => localStorage.removeItem(KEYS.auth),
  },
}

export function initializeIfNeeded() {
  if (get(KEYS.initialized)) return
  set(KEYS.settings, seedSettings)
  set(KEYS.languages, seedLanguages)
  set(KEYS.customers, seedCustomers)
  set(KEYS.packages, seedPackages)
  set(KEYS.appointments, seedAppointments)
  set(KEYS.payments, seedPayments)
  set(KEYS.plates, seedPlates)
  set(KEYS.password, '123456')
  set(KEYS.initialized, true)
}
