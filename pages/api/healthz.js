import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";

export default async function handler(req, res) {
  try {
    await connectDB();
    await Paste.findOne(); // DB check

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false });
  }
}
