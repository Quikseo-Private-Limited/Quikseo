import React, { useState } from "react";
import { useLocation } from "wouter";

type PropertyForm = {
  title: string;
  location: string;
  price: string;
  area: string;
  bedrooms: string;
  bathrooms: string;
  type: string;
  status: string;
  imageUrl: string;
  amenities: string;
  description: string;
};

const initialForm: PropertyForm = {
  title: "",
  location: "",
  price: "",
  area: "",
  bedrooms: "",
  bathrooms: "",
  type: "Apartment",
  status: "available",
  imageUrl: "",
  amenities: "",
  description: "",
};

export const addProperties = () => {
  const [, navigate] = useLocation();
  const [form, setForm] = useState<PropertyForm>(initialForm);
  const [saving, setSaving] = useState(false);

  function update<K extends keyof PropertyForm>(
    key: K,
    value: PropertyForm[K],
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function F(key: keyof PropertyForm, label: string, type: string = "text") {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          {label}
        </label>
        <input
          type={type}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2C59]/20"
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
        />
      </div>
    );
  }

  async function save() {
    setSaving(true);
    try {
      // TODO: replace with your actual API call
      // await createProperty(form)
      console.log("Saving property:", form);
      navigate("/admin/properties");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  function cancel() {
    navigate("/admin/properties");
  }

  return (
    <>
      <div>
        <div className="flex items-center justify-between pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Add Property   </h1> 
        </div> 
    </div>
        <div className="max-w-12xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold text-gray-900 text-lg">
                Add Property
              </h2>
            </div>

            <div className="p-6 grid grid-cols-2 gap-4">
              {F("title", "Title")}
              {F("location", "Location")}
              {F("price", "Price (₹)", "number")}
              {F("area", "Area (sq ft)", "number")}
              {F("bedrooms", "Bedrooms", "number")}
              {F("bathrooms", "Bathrooms", "number")}

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Type
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  value={form.type}
                  onChange={(e) => update("type", e.target.value)}
                >
                  {[
                    "Apartment",
                    "Villa",
                    "Plot",
                    "Commercial",
                    "Penthouse",
                  ].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Status
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  value={form.status}
                  onChange={(e) => update("status", e.target.value)}
                >
                  {["available", "sold", "rented"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              {F("imageUrl", "Image URL")}

              <div className="col-span-2">
                {F("amenities", "Amenities (comma-separated)")}
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                />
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
      </div>
    </>
  );
};
