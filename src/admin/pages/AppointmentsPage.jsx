import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { db } from '../store/db.js'
import DataTable from '../components/DataTable.jsx'
import FormModal from '../components/FormModal.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const timeSlots = []
for (let h = 9; h <= 18; h++) {
  timeSlots.push(`${String(h).padStart(2, '0')}:00`)
  if (h < 18) timeSlots.push(`${String(h).padStart(2, '0')}:30`)
}

const serviceTypes = ['Dış Yıkama', 'İç Temizlik', 'Komple Yıkama', 'Motor Yıkama', 'Pasta Cila']
const statuses = ['scheduled', 'completed', 'cancelled', 'noshow']

const emptyAppointment = { customerId: '', plateNumber: '', date: '', timeSlot: '09:00', status: 'scheduled', serviceType: 'Dış Yıkama' }

export default function AppointmentsPage() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(emptyAppointment)
  const [customers, setCustomers] = useState([])
  const [customerPlates, setCustomerPlates] = useState([])

  const reload = () => {
    setItems(db.appointments.getAll())
    setCustomers(db.customers.getAll())
  }
  useEffect(reload, [])

  useEffect(() => {
    if (form.customerId) {
      const customer = customers.find(c => c.id === form.customerId)
      setCustomerPlates(customer?.plates || [])
    } else {
      setCustomerPlates([])
    }
  }, [form.customerId, customers])

  const openNew = () => { setForm({ ...emptyAppointment }); setEditing(null); setModalOpen(true) }
  const openEdit = (row) => { setForm({ ...row }); setEditing(row.id); setModalOpen(true) }

  const handleSubmit = () => {
    if (editing) db.appointments.update(editing, form)
    else db.appointments.create(form)
    setModalOpen(false)
    reload()
  }

  const handleDelete = () => {
    db.appointments.delete(deleteTarget.id)
    setDeleteTarget(null)
    reload()
  }

  const getCustomerName = (id) => customers.find(c => c.id === id)?.name || '—'

  const columns = [
    { header: 'Tarih', accessor: r => r.date },
    { header: 'Saat', accessor: r => r.timeSlot },
    { header: 'Müşteri', accessor: r => getCustomerName(r.customerId) },
    { header: 'Plaka', accessor: r => r.plateNumber },
    { header: 'Hizmet', accessor: r => r.serviceType },
    { header: 'Durum', accessor: r => r.status, render: r => <StatusBadge status={r.status} /> },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Randevular</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Yeni Randevu
        </button>
      </div>

      <DataTable columns={columns} rows={items} onEdit={openEdit} onDelete={setDeleteTarget} />

      <FormModal title={editing ? 'Randevu Düzenle' : 'Yeni Randevu'} isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Müşteri</label>
          <select value={form.customerId} onChange={e => setForm(f => ({ ...f, customerId: e.target.value, plateNumber: '' }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Müşteri Seçin</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Plaka</label>
          <select value={form.plateNumber} onChange={e => setForm(f => ({ ...f, plateNumber: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Plaka Seçin</option>
            {customerPlates.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tarih</label>
            <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Saat</label>
            <select value={form.timeSlot} onChange={e => setForm(f => ({ ...f, timeSlot: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Hizmet Türü</label>
            <select value={form.serviceType} onChange={e => setForm(f => ({ ...f, serviceType: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {serviceTypes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Durum</label>
            <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {statuses.map(s => <option key={s} value={s}>{s === 'scheduled' ? 'Planlandı' : s === 'completed' ? 'Tamamlandı' : s === 'cancelled' ? 'İptal' : 'Gelmedi'}</option>)}
            </select>
          </div>
        </div>
      </FormModal>

      <ConfirmDialog isOpen={!!deleteTarget} message="Bu randevuyu silmek istediğinize emin misiniz?" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}
