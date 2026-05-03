import { Router } from "express";
import { getAuth } from "@clerk/express";

const router = Router();

const requireAuth = (req: any, res: any, next: any) => {
  const auth = getAuth(req);
  const userId = auth?.sessionClaims?.userId || auth?.userId;
  if (!userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  (req as any).userId = userId;
  next();
};

router.get("/me", requireAuth, async (req, res) => {
  try {
    const auth = getAuth(req);
    const userId = auth?.sessionClaims?.userId || auth?.userId;
    const email = (auth?.sessionClaims?.email as string) ?? "";
    const firstName = (auth?.sessionClaims?.firstName as string) ?? null;
    const lastName = (auth?.sessionClaims?.lastName as string) ?? null;
    const imageUrl = (auth?.sessionClaims?.imageUrl as string) ?? null;
    return res.json({
      userId,
      email,
      firstName,
      lastName,
      imageUrl,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get profile");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
