import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from "@/lib/admin-api"
import { Plus, Pencil, Trash2, X, Star } from "lucide-react"

interface Testimonial { id: number; name: string; location?: string | null; rating: number; review: string; imageUrl?: string | null; projectType?: string | null; createdAt: string }
const empty = { name: "", location: "", rating: 5, review: "", imageUrl: "", projectType: "" }

export default function AdminTestimonials() {
  const [items, setItems] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<"create" | "edit" | null>(null)
  const [form, setForm] = useState<Record<string, unknown>>(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = () => fetchAdminTestimonials().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  async function save() {
    setSaving(true)
    try {
      const payload = { ...form, rating: Number(form.rating) }
      if (modal === "create") await createTestimonial(payload)
      else if (editId) await updateTestimonial(editId, payload)
      setModal(null); await load()
    } catch { alert("Error saving.") }
    finally { setSaving(false) }
  }

  const F = (k: string, label: string, type = "text") => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      <input type={type} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
        value={form[k] as string ?? ""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Testimonials</h1>
          <p className="text-sm text-gray-500">{items.length} reviews</p>
        </div> 
      </div>
    
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? <p className="text-gray-400">Loading…</p> : items.map(t => (
          <div key={t.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                <p className="text-xs text-gray-500">{t.location ?? ""} {t.projectType ? `· ${t.projectType}` : ""}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setForm({ ...t }); setEditId(t.id); setModal("edit") }} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                <button onClick={async () => { if (confirm("Delete?")) { await deleteTestimonial(t.id); await load() } }} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <div className="flex mb-2">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
            <p className="text-xs text-gray-600 line-clamp-3">"{t.review}"</p>
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold">{modal === "create" ? "Add Testimonial" : "Edit Testimonial"}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              {F("name","Client Name")} {F("location","Location")}
              {F("projectType","Project Type")} {F("imageUrl","Photo URL")}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Rating (1-5)</label>
                <input type="range" min={1} max={5} value={form.rating as number} onChange={e => setForm(f => ({ ...f, rating: Number(e.target.value) }))} className="w-full" />
                <div className="flex mt-1">{Array.from({ length: form.rating as number }).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Review</label>
                <textarea rows={4} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
                  value={form.review as string ?? ""} onChange={e => setForm(f => ({ ...f, review: e.target.value }))} />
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
