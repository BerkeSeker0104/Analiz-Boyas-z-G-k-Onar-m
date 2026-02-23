import { useState, useEffect } from 'react'
import { Plus, X } from 'lucide-react'
import { db } from '../store/db.js'
import DataTable from '../components/DataTable.jsx'
import FormModal from '../components/FormModal.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const emptyCustomer = { name: '', phone: '', plates: [''], subscriptionId: '', subscriptionStart: '', remainingWashes: 0, active: true }

export default function CustomersPage() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(emptyCustomer)
  const [packages, setPackages] = useState([])

  const reload = () => {
    setItems(db.customers.getAll())
    setPackages(db.packages.getAll())
  }
  useEffect(reload, [])

  const openNew = () => { setForm({ ...emptyCustomer, plates: [''] }); setEditing(null); setModalOpen(true) }
  const openEdit = (row) => {
    setForm({ ...row, plates: row.plates?.length ? [...row.plates] : [''], subscriptionId: row.subscriptionId || '' })
    setEditing(row.id)
    setModalOpen(true)
  }

  const handleSubmit = () => {
    const data = { ...form, plates: form.plates.filter(p => p.trim()) }
    if (editing) db.customers.update(editing, data)
    else db.customers.create({ ...data, registeredAt: new Date().toISOString() })
    setModalOpen(false)
    reload()
  }

  const handleDelete = () => {
    db.customers.delete(deleteTarget.id)
    setDeleteTarget(null)
    reload()
  }

  const addPlate = () => setForm(f => ({ ...f, plates: [...f.plates, ''] }))
  const removePlate = (idx) => setForm(f => ({ ...f, plates: f.plates.filter((_, i) => i !== idx) }))
  const updatePlate = (idx, val) => setForm(f => ({ ...f, plates: f.plates.map((p, i) => i === idx ? val : p) }))

  const getPackageName = (id) => {
    const pkg = packages.find(p => p.id === id)
    return pkg?.name || '—'
  }

  const columns = [
    { header: 'Ad Soyad', accessor: r => r.name },
    { header: 'Telefon', accessor: r => r.phone },
    { header: 'Plakalar', accessor: r => r.plates?.join(', ') || '—' },
    { header: 'Abonelik', accessor: r => r.subscriptionId ? getPackageName(r.subscriptionId) : '—' },
    { header: 'Kalan Yıkama', accessor: r => r.remainingWashes === -1 ? 'Sınırsız' : r.remainingWashes },
    { header: 'Durum', accessor: r => r.active ? 'active' : 'passive', render: r => <StatusBadge status={r.active ? 'active' : 'passive'} /> },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Müşteriler</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Yeni Müşteri
        </button>
      </div>

      <DataTable columns={columns} rows={items} onEdit={openEdit} onDelete={setDeleteTarget} />

      <FormModal title={editing ? 'Müşteri Düzenle' : 'Yeni Müşteri'} isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Ad Soyad</label>
          <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Telefon</label>
          <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+905XXXXXXXXX" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Plakalar</label>
          {form.plates.map((plate, idx) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input
                type="text"
                value={plate}
                onChange={e => updatePlate(idx, e.target.value.toUpperCase())}
                placeholder="03 ABC 123"
                className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {form.plates.length > 1 && (
                <button type="button" onClick={() => removePlate(idx)} className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addPlate} className="text-sm text-blue-600 hover:text-blue-700">+ Plaka Ekle</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Abonelik Paketi</label>
            <select value={form.subscriptionId} onChange={e => setForm(f => ({ ...f, subscriptionId: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Abonelik Yok</option>
              {packages.map(pkg => <option key={pkg.id} value={pkg.id}>{pkg.name} - {pkg.price} ₺</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Kalan Yıkama</label>
            <input type="number" value={form.remainingWashes} onChange={e => setForm(f => ({ ...f, remainingWashes: parseInt(e.target.value) || 0 }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <p className="text-xs text-slate-400 mt-1">-1 = Sınırsız</p>
          </div>
        </div>
        <div className="flex items-end">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
            <span className="text-sm text-slate-700">Aktif</span>
          </label>
        </div>
      </FormModal>

      <ConfirmDialog isOpen={!!deleteTarget} message={`"${deleteTarget?.name}" müşterisini silmek istediğinize emin misiniz?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}
