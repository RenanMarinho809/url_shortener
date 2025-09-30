import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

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
      toast.success("URL encurtada com sucesso!");
    } catch (err) {
      setError("Falha ao encurtar URL. Verifique o formato.");
      toast.error("Falha ao encurtar URL. Verifique o formato.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Url_shortener</h1>
        <form onSubmit={onSubmit} className="flex gap-3">
          <input
            type="url"
            placeholder="Cole a URL aqui..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            disabled={loading}
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-50"
          >
            {loading ? "Encurtando..." : "Encurtar"}
          </button>
        </form>
        {error && <p className="text-red-600 mt-2">{error}</p>}

        <h2 className="text-xl font-semibold mt-8 mb-3">Últimos links</h2>
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-4 py-2">Original</th>
                <th className="text-left px-4 py-2">Curta</th>
                <th className="text-left px-4 py-2">Cliques</th>
                <th className="text-left px-4 py-2">Ações</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it._id} className="border-t">
                  <td className="px-4 py-2 break-all">
                    <a
                      className="text-blue-700 hover:underline"
                      href={it.originalUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {it.originalUrl}
                    </a>
                  </td>
                  <td className="px-4 py-2">
                    <a
                      className="text-blue-700 hover:underline"
                      href={it.shortUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {it.shortUrl}
                    </a>
                  </td>
                  <td className="px-4 py-2">{it.clicks}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={async () => {
                        try {
                          await axios.delete(`${apiBase}/${it._id}`);
                          await fetchList();
                          toast.success("Link deletado com sucesso!");
                        } catch (err) {
                          toast.error("Falha ao deletar link.");
                        }
                      }}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      Deletar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
