"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ListaPage() {
  const { id } = useParams();
  const router = useRouter();

  const [lista, setLista] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLista = async () => {
      try {
        const res = await fetch(`/api/listas/${id}`);
        const data = await res.json();
        setLista(data);
      } catch (error) {
        console.error("Error cargando lista", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLista();
  }, [id]);

  const handleAgregarCancion = () => {
    router.push(`/buscar?listaId=${id}`);
  };

  const handleEliminar = async (spotify_id: string) => {
    const res = await fetch(`/api/listas/${id}/eliminar-cancion`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ spotify_id }),
    });

    const data = await res.json();
    setLista(data.lista);
  };

  if (loading) return <p className="text-white">Cargando...</p>;
  if (!lista) return <p>No existe la lista</p>;

  return (
    <div className="p-8 bg-gray-900 text-white min-h-screen">

      <h1 className="text-4xl font-bold">{lista.nombre}</h1>
      <p className="text-gray-400 mb-6">{lista.descripcion}</p>

      <button
        onClick={handleAgregarCancion}
        className="bg-green-500 px-4 py-2 rounded mb-6 hover:bg-green-600"
      >
        + Agregar canciones
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.isArray(lista.canciones) && lista.canciones.length > 0 ? (
          lista.canciones.map((c: any) => (
            <div key={c.spotify_id} className="bg-gray-800 rounded p-4">

              <img
                src={c.image}
                className="w-full h-40 object-cover rounded mb-3"
                alt={c.nombre}
              />

              <h2 className="font-bold text-lg">{c.nombre}</h2>
              <p className="text-gray-400">{c.artista}</p>

              <p className="text-green-400 text-sm mt-1">
                {c.bpm} BPM • {(c.duracion_ms / 60000).toFixed(2)} min
              </p>

              <button
                onClick={() => handleEliminar(c.spotify_id)}
                className="text-red-400 text-sm mt-3 hover:text-red-500"
              >
                Eliminar
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400">Esta lista no tiene canciones todavía.</p>
        )}
      </div>
    </div>
  );
}
