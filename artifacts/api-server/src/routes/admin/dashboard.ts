import { Router, type IRouter } from "express";
import { db, projectsTable, propertiesTable, inquiriesTable, quotesTable, blogsTable, servicesTable, testimonialsTable, galleryTable } from "@workspace/db";
import { count, desc, sql } from "drizzle-orm";
import { adminAuth } from "../../middlewares/adminAuth.js";

const router: IRouter = Router();

router.get("/admin/dashboard", adminAuth, async (_req, res): Promise<void> => {
  const [[projects], [properties], [inquiries], [quotes], [blogs], [services], [testimonials], [gallery]] =
    await Promise.all([
      db.select({ count: count() }).from(projectsTable),
      db.select({ count: count() }).from(propertiesTable),
      db.select({ count: count() }).from(inquiriesTable),
      db.select({ count: count() }).from(quotesTable),
      db.select({ count: count() }).from(blogsTable),
      db.select({ count: count() }).from(servicesTable),
      db.select({ count: count() }).from(testimonialsTable),
      db.select({ count: count() }).from(galleryTable),
    ]);

  const recentInquiries = await db.select().from(inquiriesTable).orderBy(desc(inquiriesTable.createdAt)).limit(5);
  const recentQuotes = await db.select().from(quotesTable).orderBy(desc(quotesTable.createdAt)).limit(5);

  // Projects by status
  const projectsByStatus = await db
    .select({ status: projectsTable.status, count: count() })
    .from(projectsTable)
    .groupBy(projectsTable.status);

  // Properties by type
  const propertiesByType = await db
    .select({ type: propertiesTable.type, count: count() })
    .from(propertiesTable)
    .groupBy(propertiesTable.type);

  // Monthly inquiries - last 6 months
  const monthlyInquiries = await db.execute(sql`
    SELECT to_char(date_trunc('month', created_at), 'Mon YY') as month,
           COUNT(*)::int as count
    FROM inquiries
    WHERE created_at >= NOW() - INTERVAL '6 months'
    GROUP BY date_trunc('month', created_at)
    ORDER BY date_trunc('month', created_at)
  `);

  res.json({
    counts: {
      projects: projects.count,
      properties: properties.count,
      inquiries: inquiries.count,
      quotes: quotes.count,
      blogs: blogs.count,
      services: services.count,
      testimonials: testimonials.count,
      gallery: gallery.count,
    },
    recentInquiries: recentInquiries.map(i => ({ ...i, createdAt: i.createdAt.toISOString() })),
    recentQuotes: recentQuotes.map(q => ({ ...q, createdAt: q.createdAt.toISOString() })),
    projectsByStatus,
    propertiesByType,
    monthlyInquiries: monthlyInquiries.rows ?? [],
  });
});

export default router;
