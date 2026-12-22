import { getDashboardData  } from "@/api/dashboard";
import { blogs } from "@/api/blogs";
import { projects } from "@/api/projects";
import { property } from "@/api/properties";
import { services } from "@/api/services";
import { testimonials } from "@/api/testimonials";


  const BASE = "/api";


  function authHeaders(): Record<string, string> {
    const token = localStorage.getItem("adminToken");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }

  async function adminFetch(path: string, opts?: RequestInit): Promise<Response> {
    const res = await fetch(`${BASE}${path}`, {
      ...opts,
      headers: { ...authHeaders(), ...(opts?.headers as Record<string, string> | undefined) },
    });
    if (res.status === 401) {
      localStorage.removeItem("adminToken");
      window.location.href = "/admin/login";
      throw new Error("Unauthorized");
    }
    return res;
  }

  const ADMIN_PASSWORD = "bhairab@admin2024";



  export function isAdminLoggedIn(): boolean {
    // return !!localStorage.getItem("adminToken");
    return localStorage.getItem("adminLoggedIn") === "true";
  }

  export function adminLogout(): void {
    // localStorage.removeItem("adminToken");
    localStorage.removeItem("adminLoggedIn");
  }

  export async function adminLogin(password: string): Promise<{ token: string }> {
    // const res = await fetch(`${BASE}/admin/auth/login`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ password }),
    // });
    // if (!res.ok) throw new Error("Invalid password");
    // const data = await res.json() as { token: string };
    // localStorage.setItem("adminToken", data.token);
    // return data;

    if (password !== ADMIN_PASSWORD) throw new Error("Invalid password");
    localStorage.setItem("adminLoggedIn", "true");
    return { token: "local" };
  }
 
  // export async function fetchDashboard() {
  //   const res = await adminFetch("/admin/dashboard");
  //   return res.json();
  // }
  export async function fetchDashboard() {
    return getDashboardData;
  }



  // Projects
  // export async function fetchAdminProjects() {
  //   return (await adminFetch("/admin/projects")).json();
  // }
  export async function fetchAdminProjects() {
    return projects;
  }

  export async function createProject(data: Record<string, unknown>) {
    return (await adminFetch("/admin/projects", { method: "POST", body: JSON.stringify(data) })).json();
  }
  export async function updateProject(id: number, data: Record<string, unknown>) {
    return (await adminFetch(`/admin/projects/${id}`, { method: "PUT", body: JSON.stringify(data) })).json();
  }
  export async function deleteProject(id: number) {
    return (await adminFetch(`/admin/projects/${id}`, { method: "DELETE" })).json();
  }

  // Properties
  // export async function fetchAdminProperties() {
  //   return (await adminFetch("/admin/properties")).json();
  // }
  export async function fetchAdminProperties() {
    return property;
  }

  export async function createProperty(data: Record<string, unknown>) {
    return (await adminFetch("/admin/properties", { method: "POST", body: JSON.stringify(data) })).json();
  }
  export async function updateProperty(id: number, data: Record<string, unknown>) {
    return (await adminFetch(`/admin/properties/${id}`, { method: "PUT", body: JSON.stringify(data) })).json();
  }
  export async function deleteProperty(id: number) {
    return (await adminFetch(`/admin/properties/${id}`, { method: "DELETE" })).json();
  }

  // Inquiries
  export async function fetchAdminInquiries() {
    return (await adminFetch("/admin/inquiries")).json();
  }
  export async function deleteInquiry(id: number) {
    return (await adminFetch(`/admin/inquiries/${id}`, { method: "DELETE" })).json();
  }

  // Quotes
  export async function fetchAdminQuotes() {
    return (await adminFetch("/admin/quotes")).json();
  }
  export async function deleteQuote(id: number) {
    return (await adminFetch(`/admin/quotes/${id}`, { method: "DELETE" })).json();
  }

  // Blogs
  export async function fetchAdminBlogs() {
    return blogs

    // return (await adminFetch("/admin/blogs")).json();

  }
  export async function createBlog(data: Record<string, unknown>) {
    return (await adminFetch("/admin/blogs", { method: "POST", body: JSON.stringify(data) })).json();
  }
  export async function updateBlog(id: number, data: Record<string, unknown>) {
    return (await adminFetch(`/admin/blogs/${id}`, { method: "PUT", body: JSON.stringify(data) })).json();
  }
  export async function deleteBlog(id: number) {
    return (await adminFetch(`/admin/blogs/${id}`, { method: "DELETE" })).json();
  }

  // Services
  export async function fetchAdminServices() {
    return services

    // return (await adminFetch("/admin/services")).json();
  }
  export async function createService(data: Record<string, unknown>) {
    return (await adminFetch("/admin/services", { method: "POST", body: JSON.stringify(data) })).json();
  }
  export async function updateService(id: number, data: Record<string, unknown>) {
    return (await adminFetch(`/admin/services/${id}`, { method: "PUT", body: JSON.stringify(data) })).json();
  }
  export async function deleteService(id: number) {
    return (await adminFetch(`/admin/services/${id}`, { method: "DELETE" })).json();
  }

  // Testimonials
  export async function fetchAdminTestimonials() {
    return testimonials;

    // return (await adminFetch("/admin/testimonials")).json();
  }
  export async function createTestimonial(data: Record<string, unknown>) {
    return (await adminFetch("/admin/testimonials", { method: "POST", body: JSON.stringify(data) })).json();
  }
  export async function updateTestimonial(id: number, data: Record<string, unknown>) {
    return (await adminFetch(`/admin/testimonials/${id}`, { method: "PUT", body: JSON.stringify(data) })).json();
  }
  export async function deleteTestimonial(id: number) {
    return (await adminFetch(`/admin/testimonials/${id}`, { method: "DELETE" })).json();
  }

  // Gallery
  export async function fetchAdminGallery() {
    return (await adminFetch("/admin/gallery")).json();
  }
  export async function createGalleryItem(data: Record<string, unknown>) {
    return (await adminFetch("/admin/gallery", { method: "POST", body: JSON.stringify(data) })).json();
  }
  export async function updateGalleryItem(id: number, data: Record<string, unknown>) {
    return (await adminFetch(`/admin/gallery/${id}`, { method: "PUT", body: JSON.stringify(data) })).json();
  }
  export async function deleteGalleryItem(id: number) {
    return (await adminFetch(`/admin/gallery/${id}`, { method: "DELETE" })).json();
  }
