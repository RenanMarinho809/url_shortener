import React, { useEffect, useState } from "react";
import axios from "axios";

type UrlItem = {
  _id: string;
  code: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
};

const apiBase = import.meta.env.VITE_API_BASE ?? "http://localhost:4000/api";

export const App: React.FC = () => {
  const [url, setUrl] = useState("");
  const [items, setItems] = useState<UrlItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchList() {
    const res = await axios.get<UrlItem[]>(`${apiBase}/list`);
    setItems(res.data);
  }

  useEffect(() => {
    fetchList().catch(console.error);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await axios.post(`${apiBase}/shorten`, { url });
      setUrl("");
      await fetchList();
    } catch (err) {
      setError("Falha ao encurtar URL. Verifique o formato.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: 720,
        margin: "40px auto",
        padding: 16,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1>Url_shortener</h1>
      <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
        <input
          type="url"
          placeholder="Cole a URL aqui..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          style={{ flex: 1, padding: 10, fontSize: 16 }}
        />
        <button
          disabled={loading}
          type="submit"
          style={{ padding: "10px 16px", fontSize: 16 }}
        >
          {loading ? "Encurtando..." : "Encurtar"}
        </button>
      </form>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <h2 style={{ marginTop: 24 }}>Últimos links</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th
              style={{
                textAlign: "left",
                borderBottom: "1px solid #ddd",
                padding: 8,
              }}
            >
              Original
            </th>
            <th
              style={{
                textAlign: "left",
                borderBottom: "1px solid #ddd",
                padding: 8,
              }}
            >
              Curta
            </th>
            <th
              style={{
                textAlign: "left",
                borderBottom: "1px solid #ddd",
                padding: 8,
              }}
            >
              Cliques
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it._id}>
              <td
                style={{
                  padding: 8,
                  borderBottom: "1px solid #eee",
                  wordBreak: "break-all",
                }}
              >
                <a href={it.originalUrl} target="_blank" rel="noreferrer">
                  {it.originalUrl}
                </a>
              </td>
              <td style={{ padding: 8, borderBottom: "1px solid #eee" }}>
                <a href={it.shortUrl} target="_blank" rel="noreferrer">
                  {it.shortUrl}
                </a>
              </td>
              <td style={{ padding: 8, borderBottom: "1px solid #eee" }}>
                {it.clicks}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
