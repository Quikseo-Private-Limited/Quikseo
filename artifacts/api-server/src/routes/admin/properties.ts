import { Router, type IRouter } from "express";
import { db, propertiesTable, insertPropertySchema } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { adminAuth } from "../../middlewares/adminAuth.js";

const router: IRouter = Router();

router.get("/admin/properties", adminAuth, async (_req, res): Promise<void> => {
  const rows = await db.select().from(propertiesTable).orderBy(desc(propertiesTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/admin/properties", adminAuth, async (req, res): Promise<void> => {
  const parsed = insertPropertySchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.insert(propertiesTable).values(parsed.data).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.put("/admin/properties/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const parsed = insertPropertySchema.partial().safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [row] = await db.update(propertiesTable).set(parsed.data).where(eq(propertiesTable.id, id)).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/admin/properties/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.delete(propertiesTable).where(eq(propertiesTable.id, id));
  res.json({ success: true });
});

export default router;
