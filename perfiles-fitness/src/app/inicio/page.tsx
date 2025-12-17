"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

// Tus playlists dummy
const playlists = [
  { title: "Rutinas intensas", subtitle: "Lo mejor para entrenar", songs: 50, img: "/playlist1.jpg" },
  { title: "Relajación post-gym", subtitle: "Perfecta para estirarse", songs: 32, img: "/playlist2.jpg" },
  { title: "Rock motivador", subtitle: "Clásicos para el gym", songs: 75, img: "/playlist3.jpg" },
  { title: "Éxitos latinos", subtitle: "Energía para entrenar", songs: 40, img: "/playlist4.jpg" },
  { title: "Cardio electrónico", subtitle: "Ritmos para correr", songs: 28, img: "/playlist5.jpg" },
  { title: "Indie favorito", subtitle: "Ambiente alternativo", songs: 35, img: "/playlist6.jpg" },
];

export default function Inicio() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const res = await fetch("/api/usuario/me", { credentials: "include" });
      const data = await res.json();

      if (!res.ok) {
        router.replace("/login");
        return;
      }

      setUser(data);
      setLoadingUser(false);
    }

    loadUser();
  }, []);

  const handleLogout = () => {
    document.cookie = "usuario=; path=/; max-age=0;";
    router.push("/login");
  };

  if (loadingUser) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Cargando sesión...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">

      {/* SIDEBAR PROFESIONAL */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold text-green-400">
            Sistema Perfiles Fitness
          </h2>

          {/* Usuario */}
          <div className="mt-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-green-500">
              <img
                src={user?.imagen || "/avatar-default.png"}
                alt="perfil"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">{user?.nombre} {user?.apellidos}</p>
              <p className="text-xs text-gray-400">{user?.correo}</p>
            </div>
          </div>

          <span className="mt-2 inline-block px-3 py-1 text-xs rounded-full bg-green-600/20 text-green-400 border border-green-600/40">
            {user?.rol?.toUpperCase()}
          </span>

          {/* Menú */}
          <nav className="flex flex-col gap-2 mt-6">
            <Link href="/inicio" className="hover:text-green-400">Inicio</Link>
            <Link href="/buscar" className="hover:text-green-400">Buscar</Link>
            <Link href="/mi-biblioteca" className="hover:text-green-400">Mi biblioteca</Link>

            <hr className="border-gray-700 my-3" />

            <Link href="/crear-lista" className="hover:text-green-400">Crear lista</Link>
            <Link href="/canciones-te-gustan" className="hover:text-green-400">
              Canciones que te gustan
            </Link>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white py-2 rounded mt-4"
        >
          Cerrar sesión
        </button>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 p-8">

        {/* Banner */}
        <section className="mb-10 p-8 rounded-lg bg-gradient-to-r from-purple-700 via-purple-900 to-pink-700 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Bienvenido(a),{" "}
              <span className="text-green-400">{user?.nombre}</span>
            </h1>

            <p className="text-gray-200">
              Música, rutinas y playlists creadas para motivar tus entrenamientos.
            </p>
          </div>

          <button
            onClick={() => router.push("/perfil")}
            className="bg-white text-purple-700 font-bold px-5 py-2 rounded-lg shadow hover:bg-gray-200 transition"
          >
            ✏️ Editar Perfil
          </button>
        </section>

        {/* Playlists destacadas */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Listas de reproducción destacadas</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {playlists.map((pl, i) => (
              <div
                key={i}
                className="bg-gray-800 rounded p-2 hover:bg-gray-700 cursor-pointer"
              >
                <div className="relative w-full h-40 mb-2">
                  <Image src={pl.img} alt={pl.title} fill className="object-cover rounded" />
                </div>

                <h3 className="font-bold">{pl.title}</h3>
                <p className="text-sm text-gray-400">{pl.subtitle}</p>
                <p className="text-xs text-gray-500">{pl.songs} canciones</p>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
