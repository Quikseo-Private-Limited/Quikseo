import * as React from "react"
import { useEffect, useState } from "react"
import { fetchAdminQuotes, deleteQuote } from "@/lib/admin-api"
import { Trash2, Phone, Mail } from "lucide-react"

interface Quote {
  id: number; name: string; phone: string; email?: string | null
  plotSize: number; floors: number; constructionType: string
  budget?: string | null; timeline?: string | null; location?: string | null
  notes?: string | null; createdAt: string
}   

export default function AdminQuotes() {
  const [items, setItems] = useState<Quote[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<number | null>(null)

  const load = () => fetchAdminQuotes().then(setItems).catch(console.error).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const fmt = (d: string) => new Date(d).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
   
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Quote Requests</h1>
        <p className="text-sm text-gray-500">{items.length} requests from the Get Free Estimate form</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? <p className="p-6 text-gray-400">Loading…</p> : items.length === 0 ? (
          <p className="p-6 text-gray-400 text-center">No quote requests yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{["Name","Contact","Type","Plot Size","Floors","Budget","Date","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(q => (
                <React.Fragment key={q.id}>
                  <tr className="hover:bg-gray-50/50 cursor-pointer" onClick={() => setExpanded(expanded === q.id ? null : q.id)}>
                    <td className="px-4 py-3 font-medium text-gray-900">{q.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1 text-gray-600"><Phone className="w-3 h-3" />{q.phone}</span>
                        {q.email && <span className="flex items-center gap-1 text-gray-600"><Mail className="w-3 h-3" />{q.email}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{q.constructionType}</td>
                    <td className="px-4 py-3 text-gray-600">{q.plotSize} sq ft</td>
                    <td className="px-4 py-3 text-gray-600">{q.floors}</td>
                    <td className="px-4 py-3 text-gray-600">{q.budget ?? "—"}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{fmt(q.createdAt)}</td>
                    <td className="px-4 py-3">
                      <button onClick={e => { e.stopPropagation(); if (confirm("Delete?")) deleteQuote(q.id).then(load) }}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                  {expanded === q.id && (
                    <tr>
                      <td colSpan={8} className="px-4 py-3 bg-amber-50/50 border-l-4 border-amber-400">
                        <div className="flex gap-6 text-sm text-gray-700">
                          <span><strong>Location:</strong> {q.location ?? "—"}</span>
                          <span><strong>Timeline:</strong> {q.timeline ?? "—"}</span>
                          {q.notes && <span><strong>Notes:</strong> {q.notes}</span>}
                        </div>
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
