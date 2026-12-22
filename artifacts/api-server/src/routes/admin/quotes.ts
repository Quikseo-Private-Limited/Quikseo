import { Router, type IRouter } from "express";
import { db, quotesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { adminAuth } from "../../middlewares/adminAuth.js";

const router: IRouter = Router();

router.get("/admin/quotes", adminAuth, async (_req, res): Promise<void> => {
  const rows = await db.select().from(quotesTable).orderBy(desc(quotesTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.delete("/admin/quotes/:id", adminAuth, async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.delete(quotesTable).where(eq(quotesTable.id, id));
  res.json({ success: true });
});

export default router;
