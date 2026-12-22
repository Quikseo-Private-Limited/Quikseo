import React, { useState } from 'react'
import { useLocation } from 'wouter'

type ProjectForm = {
  title: string
  category: string
  location: string
  area: string
  budget: string
  completionDate: string
  status: string 
  imageUrl: string
  description: string
  featured: boolean
}

const initialForm: ProjectForm = {
  title: "",
  category: "",
  location: "",
  area: "",
  budget: "",
  completionDate: "",
  status: "ongoing",
  imageUrl: "",
  description: "",
  featured: false,
}

export const addProjects = () => {
  const [, navigate] = useLocation()
  const [form, setForm] = useState<ProjectForm>(initialForm)
  const [saving, setSaving] = useState(false)

  function update<K extends keyof ProjectForm>(key: K, value: ProjectForm[K]) {
    setForm(f => ({ ...f, [key]: value }))
  }

  function F(key: keyof ProjectForm, label: string, placeholder?: string) {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2C59]/20"
          placeholder={placeholder}
          value={form[key] as string}
          onChange={e => update(key, e.target.value as any)}
        />
      </div>
    )
  }

  async function save() {
    setSaving(true)
    try {
      // TODO: replace with your actual API call
      // await createProject(form)
      console.log("Saving project:", form)
      navigate("/admin/projects")
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  function cancel() {
    navigate("/admin/projects")
  }

  return (
    <>
    <div className="flex items-center justify-between pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Add Projects</h1> 
        </div> 
    </div>
    <div className="max-w-12xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-semibold text-gray-900 text-lg">Add Project</h2>
        </div>

        <div className="p-6 grid grid-cols-2 gap-4">
          {F("title", "Title")}
          {F("category", "Category")}
          {F("location", "Location")}
          {F("area", "Area (e.g. 2400 sq ft)")}
          {F("budget", "Budget")}
          {F("completionDate", "Completion Date")}

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
            <select
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
              value={form.status}
              onChange={e => update("status", e.target.value)}
            >
              <option value="completed">Completed</option>
              <option value="ongoing">Ongoing</option>
              <option value="upcoming">Upcoming</option>
            </select>
          </div>

          {F("imageUrl", "Image URL")}

          <div className="col-span-2">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none resize-none"
              value={form.description}
              onChange={e => update("description", e.target.value)}
            />
          </div>

          <div className="col-span-2 flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={form.featured}
              onChange={e => update("featured", e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="featured" className="text-sm text-gray-700">Featured on homepage</label>
          </div>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t">
          <button
            onClick={cancel}
            className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="px-4 py-2 text-sm rounded-lg text-white font-semibold disabled:opacity-50"
            style={{ background: "#0F2C59" }}
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
    
    </>
    
  )
}