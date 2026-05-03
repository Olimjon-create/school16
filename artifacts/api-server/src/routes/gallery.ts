import { Router } from "express";
import { desc, eq } from "drizzle-orm";
import { db, galleryTable } from "@workspace/db";
import { CreateGalleryPhotoBody, ListGalleryQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/categories", async (req, res) => {
  try {
    const photos = await db.select({ category: galleryTable.category }).from(galleryTable);
    const cats = [...new Set(photos.map((p) => p.category))];
    return res.json(cats);
  } catch (err) {
    req.log.error({ err }, "Failed to get gallery categories");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const parsed = ListGalleryQueryParams.safeParse(req.query);
    const category = parsed.success ? parsed.data.category : undefined;
    let query = db.select().from(galleryTable).orderBy(desc(galleryTable.createdAt));
    let photos;
    if (category) {
      photos = await db.select().from(galleryTable).where(eq(galleryTable.category, category)).orderBy(desc(galleryTable.createdAt));
    } else {
      photos = await db.select().from(galleryTable).orderBy(desc(galleryTable.createdAt));
    }
    const result = photos.map((p) => ({
      id: p.id,
      imageUrl: p.imageUrl,
      caption: p.caption,
      category: p.category,
      takenAt: p.takenAt ? p.takenAt.toISOString() : null,
    }));
    return res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list gallery");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const parsed = CreateGalleryPhotoBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body" });
    const { imageUrl, caption, category, takenAt } = parsed.data;
    const [photo] = await db.insert(galleryTable).values({
      imageUrl,
      caption,
      category,
      takenAt: takenAt ? new Date(takenAt) : null,
    }).returning();
    return res.status(201).json({
      id: photo.id,
      imageUrl: photo.imageUrl,
      caption: photo.caption,
      category: photo.category,
      takenAt: photo.takenAt ? photo.takenAt.toISOString() : null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create gallery photo");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
