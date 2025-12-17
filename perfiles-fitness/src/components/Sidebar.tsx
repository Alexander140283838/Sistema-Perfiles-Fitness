"use client";

import Link from "next/link";
import Image from "next/image";

export default function Sidebar({ user }: { user: any }) {
  return (
    <aside className="w-64 bg-[#0e1117] border-r border-gray-800 p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold text-green-400 mb-6">
          Sistema Perfiles Fitness
        </h2>

        {/* Usuario */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-green-500">
            <img
              src={user?.imagen || "/avatar-default.png"}
              className="w-full h-full object-cover"
              alt="Foto"
            />
          </div>

          <div>
            <p className="text-sm font-semibold">
              {user?.nombre} {user?.apellidos}
            </p>
            <p className="text-xs text-gray-400">{user?.correo}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-3 text-gray-300">
          <Link className="hover:text-green-400" href="/inicio">Inicio</Link>
          <Link className="hover:text-green-400" href="/buscar">Buscar</Link>
          <Link className="hover:text-green-400" href="/mi-biblioteca">Mi biblioteca</Link>

          <hr className="border-gray-700" />

          <Link className="hover:text-green-400" href="/crear-lista">Crear lista</Link>
          <Link className="hover:text-green-400" href="/canciones-te-gustan">
            Canciones que te gustan
          </Link>
        </nav>
      </div>
    </aside>
  );
}
