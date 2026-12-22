import { Router, type IRouter } from "express";
import { db, projectsTable, inquiriesTable, testimonialsTable } from "@workspace/db";
import { count } from "drizzle-orm";
import { GetSiteStatsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/stats", async (_req, res): Promise<void> => {
  const [projectCount] = await db.select({ count: count() }).from(projectsTable);

  res.json(GetSiteStatsResponse.parse({
    totalProjects: 150,
    happyClients: 500,
    yearsExperience: 10,
    teamSize: 25,
  }));
});

export default router;
