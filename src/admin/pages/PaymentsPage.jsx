import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { db } from '../store/db.js'
import DataTable from '../components/DataTable.jsx'
import FormModal from '../components/FormModal.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const emptyPayment = { customerId: '', amount: 0, method: 'credit_card', status: 'completed', packageName: '' }

export default function PaymentsPage() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(emptyPayment)
  const [customers, setCustomers] = useState([])
  const [packages, setPackages] = useState([])

  const reload = () => {
    setItems(db.payments.getAll())
    setCustomers(db.customers.getAll())
    setPackages(db.packages.getAll())
  }
  useEffect(reload, [])

  const openNew = () => { setForm({ ...emptyPayment }); setEditing(null); setModalOpen(true) }
  const openEdit = (row) => { setForm({ ...row }); setEditing(row.id); setModalOpen(true) }

  const handleSubmit = () => {
    const data = { ...form, date: form.date || new Date().toISOString() }
    if (editing) db.payments.update(editing, data)
    else db.payments.create(data)
    setModalOpen(false)
    reload()
  }

  const handleDelete = () => {
    db.payments.delete(deleteTarget.id)
    setDeleteTarget(null)
    reload()
  }

  const getCustomerName = (id) => customers.find(c => c.id === id)?.name || '—'

  const columns = [
    { header: 'Tarih', accessor: r => new Date(r.date).toLocaleDateString('tr-TR') },
    { header: 'Müşteri', accessor: r => getCustomerName(r.customerId) },
    { header: 'Paket', accessor: r => r.packageName || '—' },
    { header: 'Tutar', accessor: r => `${r.amount.toLocaleString('tr-TR')} ₺` },
    { header: 'Ödeme Yöntemi', accessor: r => r.method, render: r => <StatusBadge status={r.method} /> },
    { header: 'Durum', accessor: r => r.status, render: r => <StatusBadge status={r.status} /> },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Ödemeler</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Yeni Ödeme
        </button>
      </div>

      <DataTable columns={columns} rows={items} onEdit={openEdit} onDelete={setDeleteTarget} />

      <FormModal title={editing ? 'Ödeme Düzenle' : 'Yeni Ödeme'} isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Müşteri</label>
          <select value={form.customerId} onChange={e => setForm(f => ({ ...f, customerId: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Müşteri Seçin</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Paket</label>
          <select value={form.packageName} onChange={e => setForm(f => ({ ...f, packageName: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Paket Seçin</option>
            {packages.map(p => <option key={p.id} value={p.name}>{p.name} - {p.price} ₺</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tutar (₺)</label>
            <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: parseInt(e.target.value) || 0 }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Ödeme Yöntemi</label>
            <select value={form.method} onChange={e => setForm(f => ({ ...f, method: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="credit_card">Kredi Kartı</option>
              <option value="cash">Nakit</option>
              <option value="transfer">Havale</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Durum</label>
          <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="completed">Tamamlandı</option>
            <option value="pending">Bekliyor</option>
            <option value="refunded">İade</option>
          </select>
        </div>
      </FormModal>

      <ConfirmDialog isOpen={!!deleteTarget} message="Bu ödeme kaydını silmek istediğinize emin misiniz?" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}
