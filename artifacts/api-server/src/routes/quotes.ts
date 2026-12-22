import { Router, type IRouter } from "express";
import { db, quotesTable } from "@workspace/db";
import { SubmitQuoteBody, SubmitQuoteResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/quotes", async (req, res): Promise<void> => {
  const parsed = SubmitQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [quote] = await db
    .insert(quotesTable)
    .values({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email ?? null,
      plotSize: parsed.data.plotSize,
      floors: parsed.data.floors ?? 1,
      constructionType: parsed.data.constructionType,
      budget: parsed.data.budget ?? null,
      timeline: parsed.data.timeline ?? null,
      location: parsed.data.location ?? null,
      notes: parsed.data.notes ?? null,
    })
    .returning();

  res.status(201).json(SubmitQuoteResponse.parse({
    ...quote,
    createdAt: quote.createdAt.toISOString(),
  }));
});

export default router;
