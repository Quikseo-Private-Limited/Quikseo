import * as React from "react"
import { useEffect, useState } from "react"
import { fetchDashboard } from "@/lib/admin-api"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts"
import { Building2, Home, MessageSquare, FileText, BookOpen, Wrench, Images, Star } from "lucide-react"

const NAVY = "#0F2C59"
const GOLD = "#D4AF37"
const PIE_COLORS = [GOLD, NAVY, "#2E7D32", "#1565C0", "#6A1B9A", "#E65100"]

interface DashboardData {
  counts: Record<string, number>
  recentInquiries: Array<{ id: number; name: string; phone: string; service?: string | null; createdAt: string }>
  recentQuotes: Array<{ id: number; name: string; phone: string; constructionType: string; createdAt: string }>
  projectsByStatus: Array<{ status: string; count: number }>
  propertiesByType: Array<{ type: string; count: number }>
  monthlyInquiries: Array<{ month: string; count: number }>
}

function StatCard({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.ElementType; color: string }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}15` }}>
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  )
}

function fmt(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboard().then(setData).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 rounded-full border-4 border-t-transparent animate-spin" style={{ borderColor: `${NAVY} transparent ${NAVY} ${NAVY}` }} />
    </div>
  )

  if (!data) return <p className="text-red-500">Failed to load dashboard data.</p>

  const { counts, recentInquiries, recentQuotes, projectsByStatus, propertiesByType, monthlyInquiries } = data

  const statCards = [
    { label: "Projects", value: counts.projects, icon: Building2, color: NAVY },
    { label: "Properties", value: counts.properties, icon: Home, color: "#1565C0" },
    { label: "Inquiries (Leads)", value: counts.inquiries, icon: MessageSquare, color: "#2E7D32" },
    { label: "Quote Requests", value: counts.quotes, icon: FileText, color: GOLD },
    { label: "Blogs", value: counts.blogs, icon: BookOpen, color: "#6A1B9A" },
    { label: "Services", value: counts.services, icon: Wrench, color: "#E65100" },
    { label: "Testimonials", value: counts.testimonials, icon: Star, color: "#F57C00" },
    { label: "Gallery Items", value: counts.gallery, icon: Images, color: "#00838F" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Inquiries */}
        <div className="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base font-semibold text-gray-800 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>Monthly Inquiries</h2>
          {monthlyInquiries.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">No data yet — inquiries will appear here.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyInquiries} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill={GOLD} radius={[4, 4, 0, 0]} name="Inquiries" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Projects by Status */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base font-semibold text-gray-800 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>Projects by Status</h2>
          {projectsByStatus.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">No projects yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={projectsByStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} label={({ status }) => status}>
                  {projectsByStatus.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Properties by Type */}
      {propertiesByType.length > 0 && (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base font-semibold text-gray-800 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>Properties by Type</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={propertiesByType} layout="vertical" margin={{ top: 5, right: 20, left: 60, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12 }} allowDecimals={false} />
              <YAxis type="category" dataKey="type" tick={{ fontSize: 12 }} width={60} />
              <Tooltip />
              <Bar dataKey="count" fill={NAVY} radius={[0, 4, 4, 0]} name="Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base font-semibold text-gray-800 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>Recent Inquiries</h2>
          {recentInquiries.length === 0 ? (
            <p className="text-gray-400 text-sm">No inquiries yet.</p>
          ) : (
            <div className="space-y-3">
              {recentInquiries.map(i => (
                <div key={i.id} className="flex items-start justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{i.name}</p>
                    <p className="text-xs text-gray-500">{i.phone}{i.service ? ` · ${i.service}` : ""}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-4">{fmt(i.createdAt)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base font-semibold text-gray-800 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>Recent Quote Requests</h2>
          {recentQuotes.length === 0 ? (
            <p className="text-gray-400 text-sm">No quotes yet.</p>
          ) : (
            <div className="space-y-3">
              {recentQuotes.map(q => (
                <div key={q.id} className="flex items-start justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{q.name}</p>
                    <p className="text-xs text-gray-500">{q.phone} · {q.constructionType}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-4">{fmt(q.createdAt)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
