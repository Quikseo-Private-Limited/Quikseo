import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminProjects, createProject, updateProject, deleteProject } from "@/lib/admin-api"
import { Plus, Pencil, Trash2, X, CheckSquare } from "lucide-react"

interface Project {
  id: number; title: string; category: string; location: string; area?: string | null
  budget?: string | null; completionDate?: string | null; status: string
  description?: string | null; imageUrl?: string | null; featured: boolean; createdAt: string
}

const empty = { title: "", category: "Residential", location: "", area: "", budget: "", completionDate: "", status: "completed", description: "", imageUrl: "", featured: false }

export default function AdminProjects() {
  const [items, setItems] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<"create" | "edit" | null>(null)
  const [form, setForm] = useState<Record<string, unknown>>(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState("")

  const load = () => fetchAdminProjects().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setForm(empty); setModal("create") }
  function openEdit(p: Project) { setForm({ ...p }); setEditId(p.id); setModal("edit") }

  async function save() {
    setSaving(true); setMsg("")
    try {
      if (modal === "create") await createProject(form)
      else if (modal === "edit" && editId) await updateProject(editId, form)
      setModal(null); await load(); setMsg("Saved!")
    } catch { setMsg("Error saving.") }
    finally { setSaving(false) }
  }

  async function remove(id: number) {
    if (!confirm("Delete this project?")) return
    await deleteProject(id); await load()
  }

  const F = (k: string, label: string, type = "text") => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      <input type={type} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form[k] as string ?? ""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Projects</h1>
          <p className="text-sm text-gray-500">{items.length} total</p>
        </div>
        
      </div>
      {msg && <p className="text-sm text-green-600">{msg}</p>}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? <p className="p-6 text-gray-400">Loading…</p> : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{["Title","Category","Location","Status","Featured","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(p => (
                <tr key={p.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-gray-900">{p.title}</td>
                  <td className="px-4 py-3 text-gray-600">{p.category}</td>
                  <td className="px-4 py-3 text-gray-600">{p.location}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.status === "completed" ? "bg-green-100 text-green-700" : p.status === "ongoing" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{p.featured ? <CheckSquare className="w-4 h-4 text-green-600" /> : "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => remove(p.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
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
              <h2 className="font-semibold text-gray-900">{modal === "create" ? "Add Project" : "Edit Project"}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {F("title","Title")} {F("category","Category")}
              {F("location","Location")} {F("area","Area (e.g. 2400 sq ft)")}
              {F("budget","Budget")} {F("completionDate","Completion Date")}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none" value={form.status as string} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option value="completed">Completed</option><option value="ongoing">Ongoing</option><option value="upcoming">Upcoming</option>
                </select>
              </div>
              {F("imageUrl","Image URL")}
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea rows={3} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none resize-none"
                  value={form.description as string ?? ""} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <input type="checkbox" id="featured" checked={!!form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} className="w-4 h-4" />
                <label htmlFor="featured" className="text-sm text-gray-700">Featured on homepage</label>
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
