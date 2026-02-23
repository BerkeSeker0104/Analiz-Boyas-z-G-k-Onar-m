import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { db } from '../store/db.js'
import DataTable from '../components/DataTable.jsx'
import FormModal from '../components/FormModal.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const emptyPackage = { name: '', price: 0, washCount: 4, duration: 30, features: '', sortOrder: 0, active: true }

export default function PackagesPage() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(emptyPackage)

  const reload = () => setItems(db.packages.getAll())
  useEffect(reload, [])

  const openNew = () => { setForm({ ...emptyPackage }); setEditing(null); setModalOpen(true) }
  const openEdit = (row) => {
    setForm({ ...row, features: Array.isArray(row.features) ? row.features.join('\n') : row.features || '' })
    setEditing(row.id)
    setModalOpen(true)
  }

  const handleSubmit = () => {
    const data = {
      ...form,
      features: typeof form.features === 'string' ? form.features.split('\n').filter(f => f.trim()) : form.features,
    }
    if (editing) db.packages.update(editing, data)
    else db.packages.create(data)
    setModalOpen(false)
    reload()
  }

  const handleDelete = () => {
    db.packages.delete(deleteTarget.id)
    setDeleteTarget(null)
    reload()
  }

  const columns = [
    { header: 'Paket Adı', accessor: r => r.name },
    { header: 'Fiyat', accessor: r => `${r.price} ₺` },
    { header: 'Yıkama Hakkı', accessor: r => r.washCount === -1 ? 'Sınırsız' : r.washCount },
    { header: 'Süre (Gün)', accessor: r => r.duration },
    { header: 'Özellikler', accessor: r => Array.isArray(r.features) ? r.features.join(', ') : r.features },
    { header: 'Durum', accessor: r => r.active ? 'active' : 'passive', render: r => <StatusBadge status={r.active ? 'active' : 'passive'} /> },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Abonelik Paketleri</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Yeni Paket
        </button>
      </div>

      <DataTable columns={columns} rows={items} onEdit={openEdit} onDelete={setDeleteTarget} />

      <FormModal title={editing ? 'Paket Düzenle' : 'Yeni Paket'} isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Paket Adı</label>
          <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Fiyat (₺)</label>
            <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: parseInt(e.target.value) || 0 }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Yıkama Hakkı</label>
            <input type="number" value={form.washCount} onChange={e => setForm(f => ({ ...f, washCount: parseInt(e.target.value) || 0 }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <p className="text-xs text-slate-400 mt-1">-1 = Sınırsız</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Süre (Gün)</label>
            <input type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: parseInt(e.target.value) || 0 }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Özellikler (her satıra bir özellik)</label>
          <textarea value={form.features} onChange={e => setForm(f => ({ ...f, features: e.target.value }))} rows={4} placeholder="Dış yıkama&#10;İç temizlik&#10;Kurulama" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Sıralama</label>
            <input type="number" value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: parseInt(e.target.value) || 0 }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              <span className="text-sm text-slate-700">Aktif</span>
            </label>
          </div>
        </div>
      </FormModal>

      <ConfirmDialog isOpen={!!deleteTarget} message={`"${deleteTarget?.name}" paketini silmek istediğinize emin misiniz?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}
