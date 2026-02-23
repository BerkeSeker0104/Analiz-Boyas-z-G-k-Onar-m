import { createContext, useContext, useState, useEffect } from 'react'
import { db } from '../admin/store/db.js'

const CustomerAuthContext = createContext()

export function CustomerAuthProvider({ children }) {
  const [customer, setCustomer] = useState(null)

  useEffect(() => {
    const session = db.customerAuth.getSession()
    if (session?.customerId) {
      const c = db.customers.getById(session.customerId)
      if (c) setCustomer(c)
      else db.customerAuth.clearSession()
    }
  }, [])

  const refreshCustomer = () => {
    if (customer?.id) {
      const c = db.customers.getById(customer.id)
      if (c) setCustomer(c)
    }
  }

  const login = (phone) => {
    const c = db.customers.getByPhone(phone)
    if (c) {
      setCustomer(c)
      db.customerAuth.setSession({ customerId: c.id })
      return { success: true, customer: c }
    }
    return { success: false, notFound: true }
  }

  const register = (name, phone, plateNumber) => {
    const newCustomer = db.customers.create({
      name,
      phone,
      plates: plateNumber ? [plateNumber] : [],
      subscriptionId: null,
      subscriptionStart: null,
      remainingWashes: 0,
      registeredAt: new Date().toISOString(),
      active: true,
    })
    if (plateNumber) {
      db.plates.create({
        plateNumber,
        customerId: newCustomer.id,
        brand: '',
        model: '',
        color: '',
        year: new Date().getFullYear(),
      })
    }
    setCustomer(newCustomer)
    db.customerAuth.setSession({ customerId: newCustomer.id })
    return newCustomer
  }

  const logout = () => {
    setCustomer(null)
    db.customerAuth.clearSession()
  }

  return (
    <CustomerAuthContext.Provider value={{ customer, isLoggedIn: !!customer, login, register, logout, refreshCustomer }}>
      {children}
    </CustomerAuthContext.Provider>
  )
}

export const useCustomerAuth = () => useContext(CustomerAuthContext)
