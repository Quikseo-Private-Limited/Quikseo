import { projects } from "@/api/projects";
import { property } from "@/api/properties";
import { blogs } from "@/api/blogs";
import { services } from "@/api/services";
import { testimonials } from "@/api/testimonials";
// import { gallery } from "@/api/gallery";

export function getDashboardData() {
  return {
    counts: {
      projects: projects.length,
      properties: property.length,
      inquiries: 0,
      quotes: 0,
      blogs: blogs.length,
      services: services.length,
      testimonials: testimonials.length,
      // gallery: gallery.length,
    },

    recentInquiries: [],
    recentQuotes: [],

    projectsByStatus: Object.entries(
      projects.reduce((acc: Record<string, number>, p) => {
        acc[p.status] = (acc[p.status] || 0) + 1;
        return acc;
      }, {})
    ).map(([status, count]) => ({ status, count })),

    propertiesByType: Object.entries(
      property.reduce((acc: Record<string, number>, p) => {
        acc[p.type] = (acc[p.type] || 0) + 1;
        return acc;
      }, {})
    ).map(([type, count]) => ({ type, count })),

    monthlyInquiries: [],
  };
}