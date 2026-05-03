import { Router } from "express";
import { desc, eq } from "drizzle-orm";
import { db, newsTable } from "@workspace/db";
import { CreateNewsBody } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const news = await db.select().from(newsTable).orderBy(desc(newsTable.publishedAt));
    const result = news.map((n) => ({
      id: n.id,
      title: n.title,
      content: n.content,
      excerpt: n.excerpt,
      imageUrl: n.imageUrl ?? null,
      category: n.category,
      publishedAt: n.publishedAt.toISOString(),
      authorName: n.authorName,
    }));
    return res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list news");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/summary", async (req, res) => {
  try {
    const news = await db.select().from(newsTable).orderBy(desc(newsTable.publishedAt));
    if (news.length === 0) {
      return res.json({ total: 0, latestTitle: "", latestDate: "", categoryCounts: {} });
    }
    const latest = news[0];
    const categoryCounts: Record<string, number> = {};
    for (const n of news) {
      categoryCounts[n.category] = (categoryCounts[n.category] ?? 0) + 1;
    }
    return res.json({
      total: news.length,
      latestTitle: latest.title,
      latestDate: latest.publishedAt.toISOString(),
      categoryCounts,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get news summary");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
    const [news] = await db.select().from(newsTable).where(eq(newsTable.id, id));
    if (!news) return res.status(404).json({ error: "Not found" });
    return res.json({
      id: news.id,
      title: news.title,
      content: news.content,
      excerpt: news.excerpt,
      imageUrl: news.imageUrl ?? null,
      category: news.category,
      publishedAt: news.publishedAt.toISOString(),
      authorName: news.authorName,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get news by id");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const parsed = CreateNewsBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body" });
    const { title, content, excerpt, imageUrl, category, authorName } = parsed.data;
    const [news] = await db.insert(newsTable).values({
      title,
      content,
      excerpt,
      imageUrl: imageUrl ?? null,
      category,
      authorName,
    }).returning();
    return res.status(201).json({
      id: news.id,
      title: news.title,
      content: news.content,
      excerpt: news.excerpt,
      imageUrl: news.imageUrl ?? null,
      category: news.category,
      publishedAt: news.publishedAt.toISOString(),
      authorName: news.authorName,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create news");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
