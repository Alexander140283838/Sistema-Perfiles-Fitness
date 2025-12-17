"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    correo: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    setError("");
    setOk("");

    if (!form.nombre || !form.apellidos || !form.correo || !form.password) {
      setError("Completa todos los campos");
      return;
    }

    let res;
    try {
      res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch (err) {
      setError("No se pudo conectar con el servidor");
      return;
    }

    let data = null;
    try {
      data = await res.json();
    } catch {
      setError("Error inesperado del servidor");
      return;
    }

    // ⚠️ Si el correo YA está registrado
    if (!res.ok) {
      if (data?.error === "El correo ya está registrado") {
        setError("El correo ya está registrado. Redirigiendo al inicio de sesión...");
        setTimeout(() => router.replace("/login"), 1500);
        return;
      }

      setError(data?.error || "Error desconocido");
      return;
    }

    // 🟢 Registro exitoso
    setOk("Cuenta creada correctamente ✔ Redirigiendo...");
    setTimeout(() => router.replace("/login"), 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#101820]">
      <div className="bg-gray-900 p-10 w-96 rounded-3xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-green-400 mb-6">
          Crear cuenta
        </h1>

        <input
          name="nombre"
          placeholder="Nombre"
          className="w-full p-3 mb-3 rounded-xl bg-gray-800 text-white"
          onChange={handleChange}
        />

        <input
          name="apellidos"
          placeholder="Apellidos"
          className="w-full p-3 mb-3 rounded-xl bg-gray-800 text-white"
          onChange={handleChange}
        />

        <input
          name="correo"
          placeholder="Correo"
          className="w-full p-3 mb-3 rounded-xl bg-gray-800 text-white"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Contraseña"
          className="w-full p-3 mb-3 rounded-xl bg-gray-800 text-white"
          onChange={handleChange}
        />

        {error && <p className="text-red-400 text-center">{error}</p>}
        {ok && <p className="text-green-400 text-center">{ok}</p>}

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 text-black font-bold py-3 rounded-xl mt-4 hover:bg-green-600"
        >
          Registrarme
        </button>

      </div>
    </div>
  );
}
