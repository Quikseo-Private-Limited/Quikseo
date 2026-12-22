import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminProperties, createProperty, updateProperty, deleteProperty } from "@/lib/admin-api"
import { Plus, Pencil, Trash2, X } from "lucide-react"

interface Property {
  id: number; title: string; type: string; location: string; price: number
  area?: number | null; bedrooms?: number | null; bathrooms?: number | null
  status: string; description?: string | null; imageUrl?: string | null
  amenities: string[]; createdAt: string
}

const empty = { title: "", type: "Apartment", location: "", price: 0, area: "", bedrooms: "", bathrooms: "", status: "available", description: "", imageUrl: "", amenities: "" }

export default function AdminProperties() {
  const [items, setItems] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<"create" | "edit" | null>(null)
  const [form, setForm] = useState<Record<string, unknown>>(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = () => fetchAdminProperties().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setForm(empty); setModal("create") }
  function openEdit(p: Property) {
    setForm({ ...p, amenities: p.amenities.join(", ") }); setEditId(p.id); setModal("edit")
  }

  async function save() {
    setSaving(true)
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        area: form.area ? Number(form.area) : null,
        bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
        bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
        amenities: (form.amenities as string).split(",").map((s: string) => s.trim()).filter(Boolean),
      }
      if (modal === "create") await createProperty(payload)
      else if (editId) await updateProperty(editId, payload)
      setModal(null); await load()
    } catch { alert("Error saving.") }
    finally { setSaving(false) }
  }

  const F = (k: string, label: string, type = "text") => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      <input type={type} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form[k] as string ?? ""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
    </div>
  )

  const fmt = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Properties</h1>
          <p className="text-sm text-gray-500">{items.length} total</p>
        </div>
        
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? <p className="p-6 text-gray-400">Loading…</p> : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{["Title","Type","Location","Price","Bedrooms","Status","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(p => (
                <tr key={p.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-gray-900">{p.title}</td>
                  <td className="px-4 py-3 text-gray-600">{p.type}</td>
                  <td className="px-4 py-3 text-gray-600">{p.location}</td>
                  <td className="px-4 py-3 font-medium">{fmt(p.price)}</td>
                  <td className="px-4 py-3 text-gray-600">{p.bedrooms ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.status === "available" ? "bg-green-100 text-green-700" : p.status === "sold" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={async () => { if (confirm("Delete?")) { await deleteProperty(p.id); await load() } }} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold">{modal === "create" ? "Add Property" : "Edit Property"}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {F("title","Title")} {F("location","Location")}
              {F("price","Price (₹)","number")} {F("area","Area (sq ft)","number")}
              {F("bedrooms","Bedrooms","number")} {F("bathrooms","Bathrooms","number")}
              <div>    
                <label className="block text-xs font-semibold text-gray-600 mb-1">Type</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" value={form.type as string} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                  {["Apartment","Villa","Plot","Commercial","Penthouse"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>   
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" value={form.status as string} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  {["available","sold","rented"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              {F("imageUrl","Image URL")}
              <div className="col-span-2">{F("amenities","Amenities (comma-separated)")}</div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea rows={3} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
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
