import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [country, setCountry] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchCountry = async (q) => {
    const query = (q ?? country).trim();
    if (!query) return;
    setLoading(true);
    setError("");
    setData(null);
    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("País no encontrado");
      const json = await res.json();
      setData(json[0]);
    } catch (err) {
      setError(err.message || "Error en la búsqueda");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    searchCountry();
  };

  return (
    <div className="App" style={{ minHeight: "100vh", padding: 24, background: "#f8fafc", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1 style={{ fontSize: 28, marginBottom: 18 }}>🌍 Buscador de Países (REST Countries API)</h1>

      <form onSubmit={onSubmit} style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        <input
          type="text"
          placeholder="Escribe un país (ej. Ecuador)"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #d1d5db", width: 280 }}
        />
        <button type="submit" style={{ background: "#2563eb", color: "#fff", padding: "8px 14px", borderRadius: 8, border: "none" }}>
          Buscar
        </button>
      </form>

      {loading && <p>Buscando país...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {data && (
        <div style={{ background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.06)", borderRadius: 12, padding: 20, width: 380, textAlign: "center" }}>
          <img
            src={data.flags?.png}
            alt={`Bandera de ${data.name?.common}`}
            style={{ width: 160, borderRadius: 8, marginBottom: 12 }}
          />
          <h2 style={{ fontSize: 20, marginBottom: 6 }}>{data.name?.common}</h2>
          <p><strong>Capital:</strong> {data.capital?.[0] ?? "—"}</p>
          <p><strong>Región:</strong> {data.region ?? "—"}</p>
          <p><strong>Población:</strong> {(data.population ?? 0).toLocaleString()}</p>
          <p><strong>Idioma(s):</strong> {Object.values(data.languages ?? {}).join(", ") || "—"}</p>

          <pre style={{ textAlign: "left", background: "#f3f4f6", borderRadius: 8, padding: 10, marginTop: 12, maxHeight: 200, overflow: "auto", fontSize: 12 }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
