import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminGallery, createGalleryItem, updateGalleryItem, deleteGalleryItem } from "@/lib/admin-api"
import { Plus, Pencil, Trash2, X, ImageOff } from "lucide-react"

interface GalleryItem { id: number; title: string; category: string; imageUrl: string; alt?: string | null; featured: boolean; createdAt: string }
const empty = { title: "", category: "Projects", imageUrl: "", alt: "", featured: false }

export default function AdminGallery() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<"create" | "edit" | null>(null)
  const [form, setForm] = useState<Record<string, unknown>>(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [filter, setFilter] = useState("All")
   
  const load = () => fetchAdminGallery().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])
     
  async function save() {
    setSaving(true)
    try {
      if (modal === "create") await createGalleryItem(form)
      else if (editId) await updateGalleryItem(editId, form)
      setModal(null); await load()
    } catch { alert("Error saving.") }
    finally { setSaving(false) }
  }

  const categories = ["All", ...Array.from(new Set(items.map(i => i.category)))]
  const filtered = filter === "All" ? items : items.filter(i => i.category === filter)

  const F = (k: string, label: string) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      <input className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
        value={form[k] as string ?? ""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Gallery</h1>
          <p className="text-sm text-gray-500">{items.length} images</p>
        </div>
        <button onClick={() => { setForm(empty); setModal("create") }} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white" style={{ background: "#0F2C59" }}>
          <Plus className="w-4 h-4" /> Add Image
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${filter === c ? "text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"}`}
            style={filter === c ? { background: "#0F2C59" } : {}}>
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading ? <p className="text-gray-400">Loading…</p> : filtered.map(item => (
          <div key={item.id} className="group relative bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
            <div className="aspect-square bg-gray-100 relative">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.alt ?? item.title} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = "none" }} />
              ) : (
                <div className="w-full h-full flex items-center justify-center"><ImageOff className="w-8 h-8 text-gray-300" /></div>
              )}
              {item.featured && <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium text-white" style={{ background: "#D4AF37" }}>Featured</span>}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button onClick={() => { setForm({ ...item }); setEditId(item.id); setModal("edit") }} className="p-2 bg-white rounded-lg text-blue-600 shadow"><Pencil className="w-4 h-4" /></button>
                <button onClick={async () => { if (confirm("Delete?")) { await deleteGalleryItem(item.id); await load() } }} className="p-2 bg-white rounded-lg text-red-600 shadow"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
              <p className="text-xs text-gray-500">{item.category}</p>
            </div>
          </div>
        ))}
        {!loading && filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center text-gray-400">
            <ImageOff className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No images yet. Click "Add Image" to upload one.</p>
          </div>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold">{modal === "create" ? "Add Gallery Image" : "Edit Image"}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              {F("title","Title")}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" value={form.category as string} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {["Projects","Interiors","Construction","Properties","Events","Team"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              {F("imageUrl","Image URL")} {F("alt","Alt Text")}
              <div className="flex items-center gap-2">
                <input type="checkbox" id="featured" checked={!!form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} />
                <label htmlFor="featured" className="text-sm text-gray-700">Featured image</label>
              </div>
              {form.imageUrl && (
                <div className="rounded-lg overflow-hidden border border-gray-200 aspect-video bg-gray-100">
                  <img src={form.imageUrl as string} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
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
