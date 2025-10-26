import React, { useState } from "react";

export default function App() {
  const [country, setCountry] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchCountry = async () => {
    if (!country.trim()) return;
    setLoading(true);
    setError("");
    setData(null);
    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
      if (!res.ok) throw new Error("País no encontrado");
      const json = await res.json();
      setData(json[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">🌍 Buscador de Países (REST Countries API)</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Escribe un país (ej. Ecuador)"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="border rounded-lg p-2 w-64"
        />
        <button
          onClick={searchCountry}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Buscar
        </button>
      </div>

      {loading && <p>Buscando país...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {data && (
        <div className="bg-white shadow-md rounded-lg p-6 w-96 text-center">
          <img
            src={data.flags.png}
            alt={`Bandera de ${data.name.common}`}
            className="w-40 mx-auto rounded-lg mb-4"
          />
          <h2 className="text-2xl font-semibold mb-2">{data.name.common}</h2>
          <p><strong>Capital:</strong> {data.capital?.[0]}</p>
          <p><strong>Región:</strong> {data.region}</p>
          <p><strong>Población:</strong> {data.population.toLocaleString()}</p>
          <p>
            <strong>Idioma(s):</strong>{" "}
            {Object.values(data.languages || {}).join(", ")}
          </p>

          <pre className="text-left bg-gray-100 rounded-md p-3 mt-4 text-sm overflow-auto">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
