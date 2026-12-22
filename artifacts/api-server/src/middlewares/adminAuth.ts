import { createHmac } from "crypto";
import type { Request, Response, NextFunction } from "express";

const SESSION_SECRET = process.env.SESSION_SECRET ?? "fallback-secret-change-me";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "bhairab@admin2024";

export function generateAdminToken(): string {
  return createHmac("sha256", SESSION_SECRET)
    .update(`admin:${ADMIN_PASSWORD}`)
    .digest("hex");
}

export function verifyAdminPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

export function adminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const token = authHeader.slice(7);
  const expected = generateAdminToken();
  if (token !== expected) {
    res.status(401).json({ error: "Invalid token" });
    return;
  }
  next();
}
