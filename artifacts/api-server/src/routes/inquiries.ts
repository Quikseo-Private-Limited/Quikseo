import { Router, type IRouter } from "express";
import { db, inquiriesTable } from "@workspace/db";
import { SubmitInquiryBody, SubmitInquiryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/inquiries", async (req, res): Promise<void> => {
  const parsed = SubmitInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [inquiry] = await db
    .insert(inquiriesTable)
    .values({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email ?? null,
      message: parsed.data.message,
      service: parsed.data.service ?? null,
    })
    .returning();

  res.status(201).json(SubmitInquiryResponse.parse({
    ...inquiry,
    createdAt: inquiry.createdAt.toISOString(),
  }));
});

export default router;
