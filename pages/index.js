import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [views, setViews] = useState("");
  const [result, setResult] = useState(null);

  async function createPaste() {
    const body = { content };

    if (ttl) body.ttl_seconds = Number(ttl);
    if (views) body.max_views = Number(views);

    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    setResult(data);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Pastebin Lite</h1>

      <textarea
        rows={8}
        cols={50}
        value={content}
        placeholder="Enter paste content..."
        onChange={(e) => setContent(e.target.value)}
      />

      <br />

      <input
        placeholder="TTL seconds (optional)"
        value={ttl}
        onChange={(e) => setTtl(e.target.value)}
      />

      <input
        placeholder="Max views (optional)"
        value={views}
        onChange={(e) => setViews(e.target.value)}
      />

      <br />
      <button onClick={createPaste}>Create Paste</button>

      {result && (
        <p>
          Share URL: <a href={result.url}>{result.url}</a>
        </p>
      )}
    </div>
  );
}
