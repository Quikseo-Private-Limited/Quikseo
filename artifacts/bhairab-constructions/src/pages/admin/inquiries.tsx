import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminInquiries, deleteInquiry } from "@/lib/admin-api"
import { Trash2, Mail, Phone } from "lucide-react"

interface Inquiry {
  id: number; name: string; phone: string; email?: string | null
  message: string; service?: string | null; createdAt: string
}

export default function AdminInquiries() {
  const [items, setItems] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<number | null>(null)

  const load = () => fetchAdminInquiries().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const fmt = (d: string) => new Date(d).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Inquiries (Leads)</h1>
        <p className="text-sm text-gray-500">{items.length} total leads from the contact form</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? <p className="p-6 text-gray-400">Loading…</p> : items.length === 0 ? (
          <p className="p-6 text-gray-400 text-center">No inquiries yet. They'll appear here when visitors submit the contact form.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{["Name","Contact","Service","Date","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(i => (
                <React.Fragment key={i.id}>
                  <tr className="hover:bg-gray-50/50 cursor-pointer" onClick={() => setExpanded(expanded === i.id ? null : i.id)}>
                    <td className="px-4 py-3 font-medium text-gray-900">{i.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1 text-gray-600"><Phone className="w-3 h-3" /> {i.phone}</span>
                        {i.email && <span className="flex items-center gap-1 text-gray-600"><Mail className="w-3 h-3" /> {i.email}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{i.service ?? "—"}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{fmt(i.createdAt)}</td>
                    <td className="px-4 py-3">
                      <button onClick={e => { e.stopPropagation(); if (confirm("Delete this inquiry?")) deleteInquiry(i.id).then(load) }}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                  {expanded === i.id && (
                    <tr>
                      <td colSpan={5} className="px-4 py-3 bg-blue-50/50 border-l-4 border-blue-400">
                        <p className="text-sm text-gray-700 font-medium mb-1">Message:</p>
                        <p className="text-sm text-gray-600">{i.message}</p>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
