import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, CheckCircle } from 'lucide-react'
import { useCustomerAuth } from '../../context/CustomerAuthContext.jsx'
import { db } from '../../admin/store/db.js'
import PageHero from '../../components/ui/PageHero.jsx'

const timeSlots = []
for (let h = 9; h <= 18; h++) {
  timeSlots.push(`${String(h).padStart(2, '0')}:00`)
  if (h < 18) timeSlots.push(`${String(h).padStart(2, '0')}:30`)
}

const serviceTypes = ['Dış Yıkama', 'İç Temizlik', 'Komple Yıkama', 'Motor Yıkama', 'Pasta Cila']

function getNext14Days() {
  const days = []
  const today = new Date()
  for (let i = 0; i < 14; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    days.push({
      date: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' }),
      isToday: i === 0,
    })
  }
  return days
}

export default function AppointmentBooking() {
  const { customer, isLoggedIn } = useCustomerAuth()
  const navigate = useNavigate()
  const [selectedPlate, setSelectedPlate] = useState('')
  const [selectedService, setSelectedService] = useState(serviceTypes[0])
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [bookedSlots, setBookedSlots] = useState([])
  const [success, setSuccess] = useState(false)
  const days = getNext14Days()

  useEffect(() => {
    if (!isLoggedIn) { navigate('/giris'); return }
    if (customer?.plates?.length) setSelectedPlate(customer.plates[0])
  }, [isLoggedIn, customer, navigate])

  useEffect(() => {
    if (selectedDate) {
      const booked = db.appointments.getByDate(selectedDate)
        .filter(a => a.status === 'scheduled')
        .map(a => a.timeSlot)
      setBookedSlots(booked)
    }
  }, [selectedDate])

  const handleSubmit = () => {
    if (!selectedPlate || !selectedDate || !selectedTime) return
    db.appointments.create({
      customerId: customer.id,
      plateNumber: selectedPlate,
      date: selectedDate,
      timeSlot: selectedTime,
      status: 'scheduled',
      serviceType: selectedService,
    })
    setSuccess(true)
  }

  if (!isLoggedIn || !customer) return null

  return (
    <>
      <PageHero title="Randevu Al" subtitle="Online Randevu" breadcrumbs={[{ label: 'Randevu Al' }]} />
      <section className="py-12 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
              <CheckCircle size={48} className="text-emerald-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-emerald-800 mb-2">Randevunuz Oluşturuldu!</h2>
              <p className="text-emerald-600 mb-6">{selectedDate} tarihinde saat {selectedTime}'da {selectedPlate} plakalı aracınız için randevunuz alındı.</p>
              <button onClick={() => navigate('/hesabim')} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-all">
                Hesabıma Git
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Step 1: Plate */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-semibold text-slate-800 mb-3">1. Araç Seçin</h3>
                <div className="flex flex-wrap gap-2">
                  {(customer.plates || []).map(plate => (
                    <button
                      key={plate}
                      onClick={() => setSelectedPlate(plate)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${selectedPlate === plate ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-300'}`}
                    >
                      {plate}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Service */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-semibold text-slate-800 mb-3">2. Hizmet Türü</h3>
                <div className="flex flex-wrap gap-2">
                  {serviceTypes.map(service => (
                    <button
                      key={service}
                      onClick={() => setSelectedService(service)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${selectedService === service ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-300'}`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Date */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-semibold text-slate-800 mb-3">3. Tarih Seçin</h3>
                <div className="flex flex-wrap gap-2">
                  {days.map(day => (
                    <button
                      key={day.date}
                      onClick={() => { setSelectedDate(day.date); setSelectedTime('') }}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${selectedDate === day.date ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-300'}`}
                    >
                      {day.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Time */}
              {selectedDate && (
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                  <h3 className="font-semibold text-slate-800 mb-3">4. Saat Seçin</h3>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {timeSlots.map(slot => {
                      const isBooked = bookedSlots.includes(slot)
                      return (
                        <button
                          key={slot}
                          onClick={() => !isBooked && setSelectedTime(slot)}
                          disabled={isBooked}
                          className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                            isBooked ? 'bg-slate-200 text-slate-400 cursor-not-allowed line-through' :
                            selectedTime === slot ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-300'
                          }`}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={!selectedPlate || !selectedDate || !selectedTime}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 ${
                  selectedPlate && selectedDate && selectedTime
                    ? 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-xl'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Calendar size={20} /> Randevuyu Onayla
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
