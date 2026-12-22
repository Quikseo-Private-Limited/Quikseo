import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminServices, createService, updateService, deleteService } from "@/lib/admin-api"
import { Plus, Pencil, Trash2, X } from "lucide-react"

interface Service { id: number; title: string; slug: string; description: string; icon?: string | null; imageUrl?: string | null; benefits: string[]; createdAt: string }
const empty = { title: "", slug: "", description: "", icon: "", imageUrl: "", benefits: "" }
const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")

export default function AdminServices() {
  const [items, setItems] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<"create" | "edit" | null>(null)
  const [form, setForm] = useState<Record<string, unknown>>(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
   
  const load = () => fetchAdminServices().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setForm(empty); setModal("create") }
  function openEdit(s: Service) { setForm({ ...s, benefits: s.benefits.join(", ") }); setEditId(s.id); setModal("edit") }

  async function save() {
    setSaving(true)
    try {
      const payload = { ...form, benefits: (form.benefits as string).split(",").map((s: string) => s.trim()).filter(Boolean) }
      if (modal === "create") await createService(payload)
      else if (editId) await updateService(editId, payload)
      setModal(null); await load()
    } catch { alert("Error saving.") }
    finally { setSaving(false) }
  }

  const F = (k: string, label: string) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      <input className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
        value={form[k] as string ?? ""} onChange={e => {
          const val = e.target.value
          setForm(f => ({ ...f, [k]: val, ...(k === "title" && modal === "create" ? { slug: slugify(val) } : {}) }))
        }} />
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Services</h1>
          <p className="text-sm text-gray-500">{items.length} services</p>
        </div>
         
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? <p className="text-gray-400">Loading…</p> : items.map(s => (
          <div key={s.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-gray-900 text-sm">{s.title}</h3>
              <div className="flex gap-1">
                <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                <button onClick={async () => { if (confirm("Delete?")) { await deleteService(s.id); await load() } }} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2">{s.description}</p>
            <p className="text-xs text-gray-400 mt-2 font-mono">/{s.slug}</p>
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold">{modal === "create" ? "Add Service" : "Edit Service"}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              {F("title","Service Title")} {F("slug","Slug")} {F("icon","Icon Name (lucide)")} {F("imageUrl","Image URL")} {F("benefits","Benefits (comma-separated)")}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea rows={4} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
                  value={form.description as string ?? ""} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t">
              <button onClick={() => setModal(null)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50">Cancel</button>
              <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg text-white font-semibold disabled:opacity-50" style={{ background: "#0F2C59" }}>
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
