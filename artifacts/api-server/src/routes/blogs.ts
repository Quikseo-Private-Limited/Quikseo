import { Router, type IRouter } from "express";
import { db, blogsTable } from "@workspace/db";
import { eq, desc, ilike, and } from "drizzle-orm";
import {
  ListBlogsQueryParams,
  ListBlogsResponse,
  GetBlogParams,
  GetBlogResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/blogs", async (req, res): Promise<void> => {
  const params = ListBlogsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const conditions = [];
  if (params.data.category) conditions.push(eq(blogsTable.category, params.data.category));
  if (params.data.search) conditions.push(ilike(blogsTable.title, `%${params.data.search}%`));

  const rows = conditions.length > 0
    ? await db.select().from(blogsTable).where(and(...conditions)).orderBy(desc(blogsTable.publishedAt))
    : await db.select().from(blogsTable).orderBy(desc(blogsTable.publishedAt));

  res.json(ListBlogsResponse.parse(rows.map(r => ({
    ...r,
    publishedAt: r.publishedAt.toISOString(),
  }))));
});

router.get("/blogs/:slug", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
  const params = GetBlogParams.safeParse({ slug: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db.select().from(blogsTable).where(eq(blogsTable.slug, params.data.slug));

  if (!row) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }

  res.json(GetBlogResponse.parse({
    ...row,
    publishedAt: row.publishedAt.toISOString(),
  }));
});

export default router;
