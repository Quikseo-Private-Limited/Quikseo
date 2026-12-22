import React, { useState } from "react";
import { useLocation } from "wouter";

type BlogForm = {
  title: string;
  slug: string;
  author: string;
  category: string;
  imageUrl: string;
  tags: string;
  excerpt: string;
  content: string;
};

const initialForm: BlogForm = {
  title: "",
  slug: "",
  author: "",
  category: "",
  imageUrl: "",
  tags: "",
  excerpt: "",
  content: "",
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export const addBlogs = () => {
  const [, navigate] = useLocation();
  const [form, setForm] = useState<BlogForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);

  function update<K extends keyof BlogForm>(key: K, value: BlogForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleTitleChange(value: string) {
    setForm((f) => ({
      ...f,
      title: value,
      slug: slugTouched ? f.slug : slugify(value),
    }));
  }

  function F(key: keyof BlogForm, label: string) {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          {label}
        </label>
        <input
          type="text"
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
      // await createBlog(form)
      console.log("Saving blog:", form);
      navigate("/admin/blogs");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  function cancel() {
    navigate("/admin/blogs");
  }

  return (
    <>
      <div>
        <div className="flex items-center justify-between pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Poppins, sans-serif" }}>Add Blog</h1> 
        </div> 
    </div>
        <div className="max-w-12xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold text-gray-900 text-lg">
                New Blog Post
              </h2>
            </div>

            <div className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2C59]/20"
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Slug (auto-generated)
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2C59]/20"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    update("slug", e.target.value);
                  }}
                />
              </div>
              {F("author", "Author")}
              {F("category", "Category")}
              {F("imageUrl", "Cover Image URL")}

              <div className="col-span-2">
                {F("tags", "Tags (comma-separated)")}
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Excerpt
                </label>
                <textarea
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
                  value={form.excerpt}
                  onChange={(e) => update("excerpt", e.target.value)}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Content (HTML or plain text)
                </label>
                <textarea
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none font-mono text-xs"
                  value={form.content}
                  onChange={(e) => update("content", e.target.value)}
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
                {saving ? "Saving…" : "Publish"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
