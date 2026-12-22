import React, { useState } from "react";
import { useLocation } from "wouter";
import { Star } from "lucide-react";

type TestimonialForm = {
  name: string;
  location: string;
  projectType: string;
  imageUrl: string;
  rating: number;
  review: string;
};

const initialForm: TestimonialForm = {
  name: "",
  location: "",
  projectType: "",
  imageUrl: "",
  rating: 5,
  review: "",
};

export const addTestimonials = () => {
  const [, navigate] = useLocation();
  const [form, setForm] = useState<TestimonialForm>(initialForm);
  const [saving, setSaving] = useState(false);

  function update<K extends keyof TestimonialForm>(
    key: K,
    value: TestimonialForm[K],
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function F(key: keyof TestimonialForm, label: string) {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          {label}
        </label>
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2C59]/20"
          value={form[key] as string}
          onChange={(e) => update(key, e.target.value as any)}
        />
      </div>
    );
  }

  async function save() {
    setSaving(true);
    try {
      // TODO: replace with your actual API call
      // await createTestimonial(form)
      console.log("Saving testimonial:", form);
      navigate("/admin/testimonials");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  function cancel() {
    navigate("/admin/testimonials");
  }

  return (
    <>
      <div>
        <div className="flex items-center justify-between pb-6">
            <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Add Testimonial</h1> 
            </div> 
        </div>
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold text-gray-900 text-lg">
                Add Testimonial
              </h2>
            </div>

            <div className="p-6 space-y-4">
              {F("name", "Client Name")}
              {F("location", "Location")}
              {F("projectType", "Project Type")}
              {F("imageUrl", "Photo URL")}

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Rating (1-5)
                </label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={form.rating}
                  onChange={(e) => update("rating", Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex mt-1">
                  {Array.from({ length: form.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Review
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
                  value={form.review}
                  onChange={(e) => update("review", e.target.value)}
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
