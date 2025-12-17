export const dynamic = "force-dynamic";

import { NextResponse, NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Usuario from "@/models/usuario";

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const cookieHeader = req.headers.get("cookie") || "";
    const cookieUsuario = cookieHeader
      .split(";")
      .map((c) => c.trim())
      .find((c) => c.startsWith("usuario="));

    if (!cookieUsuario) {
      return NextResponse.json({ error: "No autenticado" }, { status: 401 });
    }

    const correo = decodeURIComponent(cookieUsuario.split("=")[1]) || "";
    const body = await req.json();

    const user = await Usuario.findOne({ correo });

    if (!user) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
    }

    user.nombre = body.nombre ?? user.nombre;
    user.apellidos = body.apellidos ?? user.apellidos;
    user.telefono = body.telefono ?? user.telefono;
    user.cp = body.cp ?? user.cp;
    user.imagen = body.imagen ?? user.imagen;

    await user.save();

    return NextResponse.json({ mensaje: "Perfil actualizado correctamente" });
  } catch (error) {
    console.error("ERROR actualizando usuario:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
