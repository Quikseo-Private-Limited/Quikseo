import { Router, type IRouter } from "express";
import { db, servicesTable, insertServiceSchema } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { adminAuth } from "../../middlewares/adminAuth.js";

const router: IRouter = Router();

router.get("/admin/services", adminAuth, async (_req, res): Promise<void> => {
  const rows = await db.select().from(servicesTable).orderBy(desc(servicesTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/admin/services", adminAuth, async (req, res): Promise<void> => {
  const parsed = insertServiceSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.insert(servicesTable).values(parsed.data).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.put("/admin/services/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const parsed = insertServiceSchema.partial().safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.update(servicesTable).set(parsed.data).where(eq(servicesTable.id, id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/admin/services/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.delete(servicesTable).where(eq(servicesTable.id, id));
  res.json({ success: true });
});

export default router;
