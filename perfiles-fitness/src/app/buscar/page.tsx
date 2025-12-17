"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function BuscarPage() {
  const params = useSearchParams();
  const listaId = params.get("listaId");

  const [genre, setGenre] = useState("rock");
  const [minBpm, setMinBpm] = useState(80);
  const [maxBpm, setMaxBpm] = useState(120);
  const [minDur, setMinDur] = useState(180);
  const [maxDur, setMaxDur] = useState(300);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);

  const buscar = async () => {
    setLoading(true);
    const res = await fetch(
      `/api/spotify/filtrar?genre=${genre}&minBpm=${minBpm}&maxBpm=${maxBpm}&minDur=${minDur}&maxDur=${maxDur}`
    );
    const data = await res.json();
    setTracks(data);
    setLoading(false);
  };

  const agregarCancion = async (track: any) => {
    if (!listaId) return alert("Selecciona una lista primero.");

    // 🔥 Convertimos el track al formato requerido por Mongo
    const cancion = {
      nombre: track.name,
      artista: Array.isArray(track.artists)
        ? track.artists.map((a: any) => a.name).join(", ")
        : track.artists,
      spotify_id: track.id,
      image: track.image,
      bpm: track.bpm,
      duracion_ms: track.duration_ms,
    };

    const res = await fetch(`/api/listas/${listaId}/agregar-cancion`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cancion),
    });

    if (!res.ok) return alert("❌ Error agregando canción");

    alert("🎵 Canción agregada correctamente");
  };

  return (
    <div className="p-8 bg-[#0d1117] text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-[#1DB954]">
        Buscar canciones por filtros 🎧
      </h1>

      {/* FILTROS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div>
          <label className="text-sm text-gray-300">Género</label>
          <input
            className="bg-gray-800 p-2 rounded w-full"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">BPM mínimo</label>
          <input
            type="number"
            className="bg-gray-800 p-2 rounded w-full"
            value={minBpm}
            onChange={(e) => setMinBpm(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">BPM máximo</label>
          <input
            type="number"
            className="bg-gray-800 p-2 rounded w-full"
            value={maxBpm}
            onChange={(e) => setMaxBpm(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">Duración mínima</label>
          <input
            type="number"
            className="bg-gray-800 p-2 rounded w-full"
            value={minDur}
            onChange={(e) => setMinDur(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">Duración máxima</label>
          <input
            type="number"
            className="bg-gray-800 p-2 rounded w-full"
            value={maxDur}
            onChange={(e) => setMaxDur(Number(e.target.value))}
          />
        </div>
      </div>

      <button
        onClick={buscar}
        className="bg-[#1DB954] text-black px-4 py-2 rounded font-bold hover:bg-[#1ed760]"
      >
        Buscar canciones
      </button>

      {/* RESULTADOS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {tracks.map((t: any) => (
          <div key={t.id} className="bg-gray-800 rounded p-4">
            <img src={t.image} className="w-full h-40 object-cover rounded mb-3" />

            <h2 className="font-bold">{t.name}</h2>
            <p className="text-gray-400">{t.artists}</p>

            <p className="text-green-400 text-sm mt-1">
              {t.bpm} BPM • {(t.duration_ms / 60000).toFixed(2)} min
            </p>

            <button
              onClick={() => agregarCancion(t)}
              className="bg-[#1DB954] text-black mt-3 px-3 py-1 rounded hover:bg-[#1ed760]"
            >
              + Agregar a esta lista
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
