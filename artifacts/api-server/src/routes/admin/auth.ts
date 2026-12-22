import { Router, type IRouter } from "express";
import { generateAdminToken, verifyAdminPassword } from "../../middlewares/adminAuth.js";

const router: IRouter = Router();

router.post("/admin/auth/login", (req, res): void => {
  const { password } = req.body as { password?: string };
  if (!password || !verifyAdminPassword(password)) {
    res.status(401).json({ error: "Invalid password" });
    return;
  }
  res.json({ token: generateAdminToken() });
});

export default router;
