"use client";

import { useEffect, useState, ChangeEvent } from "react";

export default function Perfil() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    cp: "",
    correo: "",
    rol: "",
    imagen: "",
  });

  const [passwords, setPasswords] = useState({
    actual: "",
    nueva: "",
  });

  const [subiendoImagen, setSubiendoImagen] = useState(false);

  // 🔹 Cargar datos del usuario
  useEffect(() => {
    async function loadUser() {
      const res = await fetch("/api/usuario/me", { credentials: "include" });
      const data = await res.json();

      if (!res.ok) {
        alert("Error cargando usuario: " + data.error);
        return;
      }

      setForm({
        nombre: data.nombre || "",
        apellidos: data.apellidos || "",
        telefono: data.telefono || "",
        cp: data.cp || "",
        correo: data.correo || "",
        rol: data.rol || "",
        imagen: data.avatar || "",
      });
    }

    loadUser();
  }, []);

  // 🔹 Inputs normales
  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // 🔹 Inputs contraseña
  const handlePassChange = (e: ChangeEvent<HTMLInputElement>) =>
    setPasswords({ ...passwords, [e.target.name]: e.target.value });

  // 🔹 Guardar perfil
  const guardarPerfil = async () => {
    const res = await fetch("/api/usuario/actualizar", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) return alert("❌ " + data.error);

    alert("Perfil actualizado 🎉");
  };

  // 🔹 Cambiar contraseña
  const cambiarPassword = async () => {
    const res = await fetch("/api/usuario/cambiar-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(passwords),
    });

    const data = await res.json();
    if (!res.ok) return alert("❌ " + data.error);

    alert("Contraseña actualizada 🔐");
    setPasswords({ actual: "", nueva: "" });
  };

  // 🔹 SUBIR IMAGEN DE PERFIL (CLAVE)
  const subirImagen = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setSubiendoImagen(true);

    const res = await fetch("/api/usuario/avatar", {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    const data = await res.json();
    setSubiendoImagen(false);

    if (!res.ok) {
      alert("❌ " + data.message);
      return;
    }

    // Actualizar imagen inmediatamente
    setForm({ ...form, imagen: data.avatar });
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-4xl font-bold text-green-400 mb-2">Mi perfil</h1>
      <p className="text-gray-400 mb-6">Administra tu información personal</p>

      {/* FOTO DE PERFIL */}
      <div className="bg-gray-800 rounded-3xl p-6 w-72 mb-8 text-center">
        <img
          src={form.imagen || "/avatar-default.png"}
          alt="foto"
          className="rounded-full w-40 h-40 mx-auto border-4 border-green-500 object-cover"
        />

        <label className="mt-4 block cursor-pointer">
          <span className="inline-block bg-green-500 text-black px-4 py-2 rounded-xl text-sm hover:bg-green-400">
            {subiendoImagen ? "Subiendo..." : "Cambiar imagen"}
          </span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={subirImagen}
          />
        </label>

        <p className="text-center mt-4 font-semibold">{form.correo}</p>
        <span className="block text-center mt-2 px-3 py-1 bg-green-500/20 border border-green-500 text-green-400 rounded-full text-xs">
          Rol: {form.rol}
        </span>
      </div>

      {/* INFORMACIÓN PERSONAL */}
      <div className="bg-gray-800 rounded-3xl p-8 mb-8">
        <h2 className="text-2xl mb-4">Información personal</h2>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} />
          <Input label="Apellidos" name="apellidos" value={form.apellidos} onChange={handleChange} />
          <Input label="Teléfono" name="telefono" value={form.telefono} onChange={handleChange} />
          <Input label="Código postal" name="cp" value={form.cp} onChange={handleChange} />
        </div>

        <button
          onClick={guardarPerfil}
          className="mt-6 bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-xl"
        >
          Guardar cambios
        </button>
      </div>

      {/* CAMBIAR CONTRASEÑA */}
      <div className="bg-gray-800 rounded-3xl p-8">
        <h2 className="text-2xl mb-4">Cambiar contraseña</h2>

        <div className="grid grid-cols-2 gap-4">
          <InputPassword label="Contraseña actual" name="actual" value={passwords.actual} onChange={handlePassChange} />
          <InputPassword label="Nueva contraseña" name="nueva" value={passwords.nueva} onChange={handlePassChange} />
        </div>

        <button
          onClick={cambiarPassword}
          className="mt-6 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl"
        >
          Cambiar contraseña
        </button>
      </div>
    </div>
  );
}

/* ------------------ COMPONENTES ------------------ */

function Input({ label, name, value, onChange }: any) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-gray-300">{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        className="bg-[#1b2336] p-3 rounded-xl border border-gray-700"
      />
    </div>
  );
}

function InputPassword({ label, name, value, onChange }: any) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-gray-300">{label}</label>
      <input
        type="password"
        name={name}
        value={value}
        onChange={onChange}
        className="bg-[#1b2336] p-3 rounded-xl border border-gray-700"
      />
    </div>
  );
}
