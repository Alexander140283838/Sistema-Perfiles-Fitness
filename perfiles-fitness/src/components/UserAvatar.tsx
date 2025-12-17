"use client";

import { useRouter } from "next/navigation";

export default function Navbar({ user }: { user: any }) {
  const router = useRouter();

  const logout = () => {
    document.cookie = "usuario=; path=/; max-age=0;";
    router.push("/login");
  };

  return (
    <header className="h-16 w-full bg-[#111827] border-b border-gray-800 flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-white">Dashboard</h1>

      {/* Avatar + menú */}
      <div className="flex items-center gap-3 cursor-pointer">
        <img
          src={user?.imagen || "/avatar-default.png"}
          className="w-10 h-10 rounded-full border border-gray-600 object-cover"
          alt="avatar"
        />

        <div className="text-sm text-white font-medium">
          {user?.nombre}
        </div>

        <button
          onClick={logout}
          className="ml-4 text-red-400 hover:text-red-300 text-sm"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}
