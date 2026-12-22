import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminBlogs, createBlog, updateBlog, deleteBlog } from "@/lib/admin-api"
import { Plus, Pencil, Trash2, X } from "lucide-react"

interface Blog {
  id: number; title: string; slug: string; excerpt: string
  content?: string | null; author: string; category?: string | null
  imageUrl?: string | null; publishedAt: string; tags: string[]
}

const empty = { title: "", slug: "", excerpt: "", content: "", author: "Admin", category: "Construction", imageUrl: "", tags: "" }

function slugify(s: string) { return s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") }

export default function AdminBlogs() {
  const [items, setItems] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<"create" | "edit" | null>(null)
  const [form, setForm] = useState<Record<string, unknown>>(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = () => fetchAdminBlogs().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setForm(empty); setModal("create") }
  function openEdit(b: Blog) { setForm({ ...b, tags: b.tags.join(", ") }); setEditId(b.id); setModal("edit") }

  async function save() {
    setSaving(true)
    try {
      const payload = {
        ...form,
        tags: (form.tags as string).split(",").map((s: string) => s.trim()).filter(Boolean),
        publishedAt: new Date().toISOString(),
      }
      if (modal === "create") await createBlog(payload)
      else if (editId) await updateBlog(editId, payload)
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

  const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Blogs</h1>
          <p className="text-sm text-gray-500">{items.length} posts</p>
        </div> 
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? <p className="p-6 text-gray-400">Loading…</p> : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{["Title","Slug","Author","Category","Published","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(b => (
                <tr key={b.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{b.title}</td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">{b.slug}</td>
                  <td className="px-4 py-3 text-gray-600">{b.author}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">{b.category ?? "—"}</span></td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{fmt(b.publishedAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(b)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={async () => { if (confirm("Delete?")) { await deleteBlog(b.id); await load() } }} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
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
              <h2 className="font-semibold">{modal === "create" ? "New Blog Post" : "Edit Blog Post"}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-2">{F("title","Title")}</div>
              {F("slug","Slug (auto-generated)")} {F("author","Author")}
              {F("category","Category")} {F("imageUrl","Cover Image URL")}
              <div className="col-span-2">{F("tags","Tags (comma-separated)")}</div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Excerpt</label>
                <textarea rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
                  value={form.excerpt as string ?? ""} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Content (HTML or plain text)</label>
                <textarea rows={6} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none font-mono text-xs"
                  value={form.content as string ?? ""} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t">
              <button onClick={() => setModal(null)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50">Cancel</button>
              <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg text-white font-semibold disabled:opacity-50" style={{ background: "#0F2C59" }}>
                {saving ? "Saving…" : "Publish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
