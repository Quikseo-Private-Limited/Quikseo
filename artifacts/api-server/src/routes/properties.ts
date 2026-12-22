import { Router, type IRouter } from "express";
import { db, propertiesTable } from "@workspace/db";
import { eq, and, gte, lte } from "drizzle-orm";
import {
  ListPropertiesQueryParams,
  ListPropertiesResponse,
  GetPropertyParams,
  GetPropertyResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/properties", async (req, res): Promise<void> => {
  const params = ListPropertiesQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const conditions = [];
  if (params.data.type) conditions.push(eq(propertiesTable.type, params.data.type));
  if (params.data.location) conditions.push(eq(propertiesTable.location, params.data.location));
  if (params.data.minPrice != null) conditions.push(gte(propertiesTable.price, params.data.minPrice));
  if (params.data.maxPrice != null) conditions.push(lte(propertiesTable.price, params.data.maxPrice));
  if (params.data.bedrooms != null) conditions.push(eq(propertiesTable.bedrooms, params.data.bedrooms));

  const rows = conditions.length > 0
    ? await db.select().from(propertiesTable).where(and(...conditions))
    : await db.select().from(propertiesTable);

  res.json(ListPropertiesResponse.parse(rows));
});

router.get("/properties/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetPropertyParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db.select().from(propertiesTable).where(eq(propertiesTable.id, params.data.id));

  if (!row) {
    res.status(404).json({ error: "Property not found" });
    return;
  }

  res.json(GetPropertyResponse.parse(row));
});

export default router;
