"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    if (!correo || !password) {
      setError("Por favor completa todos los campos");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ correo, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Credenciales incorrectas");
        setLoading(false);
        return;
      }

      router.replace("/inicio");
    } catch (err) {
      setError("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-700 via-purple-900 to-pink-700">
      <div className="bg-gray-900 p-10 rounded-3xl shadow-2xl w-96">
        
        <h1 className="text-3xl font-bold text-center text-green-400 mb-6">
          Sistema Perfiles Fitness
        </h1>

        <input
          type="text"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl bg-gray-800 text-white"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-2 p-3 rounded-xl bg-gray-800 text-white"
        />

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          className={`w-full font-bold py-3 rounded-xl ${
            loading ? "bg-gray-500" : "bg-green-400 text-black hover:bg-green-500"
          }`}
        >
          {loading ? "Cargando..." : "Iniciar sesión"}
        </button>

        {/* 🔥 Botón para ir al Registro */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          ¿No tienes cuenta?{" "}
          <span
            className="text-green-400 cursor-pointer hover:underline"
            onClick={() => router.push("/register")}
          >
            Crear una cuenta
          </span>
        </p>
      </div>
    </div>
  );
}
