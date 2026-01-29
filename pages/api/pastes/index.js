import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    await connectDB();

    const { content, ttl_seconds, max_views } = req.body;

    // Validation
    if (!content || typeof content !== "string" || content.trim() === "") {
      return res.status(400).json({ error: "content is required" });
    }

    if (ttl_seconds !== undefined) {
      if (!Number.isInteger(ttl_seconds) || ttl_seconds < 1) {
        return res.status(400).json({ error: "ttl_seconds must be >= 1" });
      }
    }

    if (max_views !== undefined) {
      if (!Number.isInteger(max_views) || max_views < 1) {
        return res.status(400).json({ error: "max_views must be >= 1" });
      }
    }

    // Expiry timestamp
    let expiresAt = null;
    if (ttl_seconds) {
      expiresAt = new Date(Date.now() + ttl_seconds * 1000);
    }

    const paste = await Paste.create({
      content,
      expiresAt,
      maxViews: max_views || null,
      viewsUsed: 0,
    });

    return res.status(201).json({
      id: paste._id.toString(),
      url: `${process.env.BASE_URL}/p/${paste._id}`,
    });
  } catch (err) {
    return res.status(500).json({ error: "server error" });
  }
}
