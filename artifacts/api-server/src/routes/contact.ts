import { Router } from "express";
import { db, contactsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const parsed = SubmitContactBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body" });
    const { name, email, phone, subject, message } = parsed.data;
    await db.insert(contactsTable).values({
      name,
      email,
      phone: phone ?? null,
      subject,
      message,
    });
    return res.json({ success: true, message: "Your message has been received. We will get back to you soon." });
  } catch (err) {
    req.log.error({ err }, "Failed to submit contact form");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
