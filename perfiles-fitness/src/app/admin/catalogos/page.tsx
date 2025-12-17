"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Registro = Record<string, any>;

const CATALOGOS = [
  { id: "music_genre", label: "Géneros musicales" },
  { id: "cadence", label: "Cadencia" },
  { id: "intensity", label: "Intensidad" },
  { id: "resistance", label: "Resistencia" },
  { id: "energy_zone", label: "Zona de energía" },
];

export default function CatalogosAdminPage() {
  const router = useRouter();

  const [loadingUser, setLoadingUser] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const [tipo, setTipo] = useState("music_genre");
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Registro>({});
  const [editID, setEditID] = useState<string | null>(null);

  // 🔐 VALIDACIÓN ADMIN (FINAL)
  useEffect(() => {
    const verificar = async () => {
      const res = await fetch("/api/usuario/me", { cache: "no-store" });

      if (!res.ok) return router.replace("/login");

      const data = await res.json();
      const rol = String(data.rol || "").toLowerCase();

      if (rol !== "admin") {
        router.replace("/inicio");
        return;
      }

      setIsAdmin(true);
      setLoadingUser(false);
    };

    verificar();
  }, []);

  // 📦 Cargar catálogo
  const cargarCatalogo = async () => {
    try {
      const res = await fetch(`/api/catalogos?tipo=${tipo}`, {
        cache: "no-store",
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Error cargando datos");
        return;
      }

      setRegistros(data.registros || []);
    } catch {
      setError("Error de conexión");
    }
  };

  useEffect(() => {
    if (isAdmin) cargarCatalogo();
  }, [tipo, isAdmin]);

  const crearNuevo = () => {
    setForm({ nombre: "", spotify_id: "" });
    setEditID(null);
    setShowModal(true);
  };

  const editar = (r: Registro) => {
    setForm({ nombre: r.nombre, spotify_id: r.spotify_id });
    setEditID(r._id);
    setShowModal(true);
  };

  const guardar = async () => {
    const res = await fetch(
      editID ? `/api/catalogos?id=${editID}` : `/api/catalogos`,
      {
        method: editID ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, tipo }),
      }
    );

    if (!res.ok) {
      setError("No se pudo guardar");
      return;
    }

    setShowModal(false);
    cargarCatalogo();
  };

  const eliminar = async (id: string) => {
    if (!confirm("¿Eliminar registro?")) return;
    await fetch(`/api/catalogos?id=${id}`, { method: "DELETE" });
    cargarCatalogo();
  };

  if (loadingUser) return <div className="p-10 text-white">Cargando...</div>;
  if (!isAdmin) return null;

  return (
    <div className="flex min-h-screen bg-[#050816] text-white">
      <aside className="w-64 bg-[#0b0f1a] p-6 border-r border-gray-800">
        <h2 className="text-green-400 font-bold mb-6">Catálogos</h2>
        {CATALOGOS.map((c) => (
          <button
            key={c.id}
            onClick={() => setTipo(c.id)}
            className={`block w-full px-4 py-2 rounded-lg mb-2 ${
              tipo === c.id
                ? "bg-green-500 text-black font-bold"
                : "hover:bg-gray-800"
            }`}
          >
            {c.label}
          </button>
        ))}
      </aside>

      <main className="flex-1 p-10">
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold">
            {CATALOGOS.find((c) => c.id === tipo)?.label}
          </h1>
          <button
            onClick={crearNuevo}
            className="bg-green-500 text-black px-4 py-2 rounded-lg"
          >
            + Nuevo
          </button>
        </div>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <table className="w-full border border-gray-800">
          <thead>
            <tr className="bg-[#101626]">
              <th className="p-3">Nombre</th>
              <th className="p-3">Spotify ID</th>
              <th className="p-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((r) => (
              <tr key={r._id} className="bg-[#0b101c]">
                <td className="p-3">{r.nombre}</td>
                <td className="p-3">{r.spotify_id || "-"}</td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => editar(r)}
                    className="bg-blue-500 px-2 py-1 mr-2 rounded"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminar(r._id)}
                    className="bg-red-500 px-2 py-1 rounded"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}
