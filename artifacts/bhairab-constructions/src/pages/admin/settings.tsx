import * as React from "react"
import { Shield, Key, Globe, Bell, Info } from "lucide-react"

export default function AdminSettings() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Settings</h1>
        <p className="text-sm text-gray-500">Admin panel configuration and information</p>
      </div>

      {/* Admin Security */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#0F2C591A" }}>
            <Shield className="w-5 h-5" style={{ color: "#0F2C59" }} />
          </div>
          <h2 className="font-semibold text-gray-900">Admin Security</h2>
        </div>
        <div className="space-y-3 text-sm text-gray-600">
          <p>Admin access is protected by a password stored as the <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">ADMIN_PASSWORD</code> environment variable.</p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="font-semibold text-amber-800 mb-1">⚠️ Change the default password</p>
            <p className="text-amber-700 text-xs">The default password is <code>bhairab@admin2024</code>. Set the <code>ADMIN_PASSWORD</code> secret in your Replit environment to a strong custom password before going live.</p>
          </div>
        </div>
      </div>
 
      {/* API Info */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#0F2C591A" }}>
            <Key className="w-5 h-5" style={{ color: "#0F2C59" }} />
          </div>
          <h2 className="font-semibold text-gray-900">API Endpoints</h2>
        </div>
        <div className="space-y-2 text-sm font-mono text-gray-600">
          {[
            "GET  /api/admin/dashboard",
            "GET  /api/admin/projects",
            "POST /api/admin/projects",
            "PUT  /api/admin/projects/:id",
            "DELETE /api/admin/projects/:id",
            "GET  /api/admin/properties",
            "GET  /api/admin/inquiries",
            "GET  /api/admin/quotes",
            "GET  /api/admin/blogs",
            "POST /api/admin/blogs",
            "GET  /api/admin/services",
            "GET  /api/admin/testimonials",
            "GET  /api/admin/gallery",
            "POST /api/admin/gallery",
          ].map(e => (
            <p key={e} className="text-xs bg-gray-50 px-3 py-1.5 rounded">{e}</p>
          ))}
          <p className="text-xs text-gray-400 pt-2">All /api/admin/* routes require <code>Authorization: Bearer &lt;token&gt;</code></p>
        </div>
      </div>

      {/* Site Info */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#0F2C591A" }}>
            <Globe className="w-5 h-5" style={{ color: "#0F2C59" }} />
          </div>
          <h2 className="font-semibold text-gray-900">Site Information</h2>
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          {[
            ["Company", "Quikseo"],
            ["Brand Colors", "Navy Blue #0F2C59 + Gold #D4AF37"],
            ["Fonts", "Poppins (headings) + Inter (body)"],
            ["Tech Stack", "React + Vite + Express + PostgreSQL"],
            ["Admin URL", "/admin"],
            ["API Base", "/api"],
          ].map(([k, v]) => (
            <React.Fragment key={k}>
              <dt className="text-gray-500 font-medium">{k}</dt>
              <dd className="text-gray-900">{v}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>

      {/* Calculators Info */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#0F2C591A" }}>
            <Info className="w-5 h-5" style={{ color: "#0F2C59" }} />
          </div>
          <h2 className="font-semibold text-gray-900">Calculators</h2>
        </div>
        <div className="text-sm text-gray-600 space-y-2">
          <p><strong>Cost Calculator</strong> — Takes plot size (sq ft), floors, quality tier (basic/standard/premium), and location to estimate total construction cost, material cost, and labour cost. Available at <code className="bg-gray-100 px-1 rounded text-xs">/cost-calculator</code>.</p>
          <p><strong>EMI Calculator</strong> — Takes loan amount, interest rate (%), and tenure (years) to compute monthly EMI, total payment, and total interest. Available at <code className="bg-gray-100 px-1 rounded text-xs">/emi-calculator</code>.</p>
          <p className="text-gray-400 text-xs">Both calculators run entirely on the frontend — no backend required. Results are computed in real time with standard industry formulas.</p>
        </div>
      </div>
    </div>
  )
}
