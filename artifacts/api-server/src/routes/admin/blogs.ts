import { Router, type IRouter } from "express";
import { db, blogsTable, insertBlogSchema } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { adminAuth } from "../../middlewares/adminAuth.js";

const router: IRouter = Router();

router.get("/admin/blogs", adminAuth, async (_req, res): Promise<void> => {
  const rows = await db.select().from(blogsTable).orderBy(desc(blogsTable.publishedAt));
  res.json(rows.map(r => ({ ...r, publishedAt: r.publishedAt.toISOString() })));
});

router.post("/admin/blogs", adminAuth, async (req, res): Promise<void> => {
  const parsed = insertBlogSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.insert(blogsTable).values(parsed.data).returning();
  res.status(201).json({ ...row, publishedAt: row.publishedAt.toISOString() });
});

router.put("/admin/blogs/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const parsed = insertBlogSchema.partial().safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.update(blogsTable).set(parsed.data).where(eq(blogsTable.id, id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ ...row, publishedAt: row.publishedAt.toISOString() });
});

router.delete("/admin/blogs/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.delete(blogsTable).where(eq(blogsTable.id, id));
  res.json({ success: true });
});

export default router;
