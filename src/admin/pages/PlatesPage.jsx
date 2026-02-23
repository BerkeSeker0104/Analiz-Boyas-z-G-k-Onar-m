import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { db } from '../store/db.js'
import DataTable from '../components/DataTable.jsx'
import FormModal from '../components/FormModal.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'

const emptyPlate = { plateNumber: '', customerId: '', brand: '', model: '', color: '', year: 2024 }

export default function PlatesPage() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(emptyPlate)
  const [customers, setCustomers] = useState([])

  const reload = () => {
    setItems(db.plates.getAll())
    setCustomers(db.customers.getAll())
  }
  useEffect(reload, [])

  const openNew = () => { setForm({ ...emptyPlate }); setEditing(null); setModalOpen(true) }
  const openEdit = (row) => { setForm({ ...row }); setEditing(row.id); setModalOpen(true) }

  const handleSubmit = () => {
    if (editing) db.plates.update(editing, form)
    else db.plates.create(form)
    setModalOpen(false)
    reload()
  }

  const handleDelete = () => {
    db.plates.delete(deleteTarget.id)
    setDeleteTarget(null)
    reload()
  }

  const getCustomerName = (id) => customers.find(c => c.id === id)?.name || '—'

  const columns = [
    { header: 'Plaka No', accessor: r => r.plateNumber },
    { header: 'Müşteri', accessor: r => getCustomerName(r.customerId) },
    { header: 'Marka', accessor: r => r.brand || '—' },
    { header: 'Model', accessor: r => r.model || '—' },
    { header: 'Renk', accessor: r => r.color || '—' },
    { header: 'Yıl', accessor: r => r.year || '—' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Plaka Yönetimi</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Yeni Plaka
        </button>
      </div>

      <DataTable columns={columns} rows={items} onEdit={openEdit} onDelete={setDeleteTarget} />

      <FormModal title={editing ? 'Plaka Düzenle' : 'Yeni Plaka'} isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Plaka No</label>
          <input type="text" value={form.plateNumber} onChange={e => setForm(f => ({ ...f, plateNumber: e.target.value.toUpperCase() }))} placeholder="03 ABC 123" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Müşteri</label>
          <select value={form.customerId} onChange={e => setForm(f => ({ ...f, customerId: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Müşteri Seçin</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Marka</label>
            <input type="text" value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} placeholder="Toyota" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Model</label>
            <input type="text" value={form.model} onChange={e => setForm(f => ({ ...f, model: e.target.value }))} placeholder="Corolla" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Renk</label>
            <input type="text" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} placeholder="Beyaz" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Yıl</label>
            <input type="number" value={form.year} onChange={e => setForm(f => ({ ...f, year: parseInt(e.target.value) || 0 }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
      </FormModal>

      <ConfirmDialog isOpen={!!deleteTarget} message={`"${deleteTarget?.plateNumber}" plakasını silmek istediğinize emin misiniz?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}
