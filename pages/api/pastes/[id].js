import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";
import { getNow } from "@/lib/time";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    await connectDB();

    const paste = await Paste.findById(req.query.id);

    if (!paste) {
      return res.status(404).json({ error: "not found" });
    }

    const now = getNow(req);

    // TTL expiry check
    if (paste.expiresAt && now > paste.expiresAt.getTime()) {
      return res.status(404).json({ error: "expired" });
    }

    // View limit check
    if (paste.maxViews !== null && paste.viewsUsed >= paste.maxViews) {
      return res.status(404).json({ error: "view limit exceeded" });
    }

    // Count view
    paste.viewsUsed += 1;
    await paste.save();

    const remainingViews =
      paste.maxViews === null ? null : paste.maxViews - paste.viewsUsed;

    return res.status(200).json({
      content: paste.content,
      remaining_views: remainingViews < 0 ? 0 : remainingViews,
      expires_at: paste.expiresAt ? paste.expiresAt.toISOString() : null,
    });
  } catch (err) {
    return res.status(404).json({ error: "not found" });
  }
}
