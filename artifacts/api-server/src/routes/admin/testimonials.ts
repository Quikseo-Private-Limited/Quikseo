import { Router, type IRouter } from "express";
import { db, testimonialsTable, insertTestimonialSchema } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { adminAuth } from "../../middlewares/adminAuth.js";

const router: IRouter = Router();

router.get("/admin/testimonials", adminAuth, async (_req, res): Promise<void> => {
  const rows = await db.select().from(testimonialsTable).orderBy(desc(testimonialsTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/admin/testimonials", adminAuth, async (req, res): Promise<void> => {
  const parsed = insertTestimonialSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.insert(testimonialsTable).values(parsed.data).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.put("/admin/testimonials/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const parsed = insertTestimonialSchema.partial().safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.update(testimonialsTable).set(parsed.data).where(eq(testimonialsTable.id, id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/admin/testimonials/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.delete(testimonialsTable).where(eq(testimonialsTable.id, id));
  res.json({ success: true });
});

export default router;
