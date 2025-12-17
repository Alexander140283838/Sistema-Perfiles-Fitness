export const dynamic = "force-dynamic";

import { NextResponse, NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Usuario from "@/models/usuario";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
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

    const correo = decodeURIComponent(cookieUsuario.split("=")[1]);
    const { passwordActual, passwordNueva } = await req.json();

    const user = await Usuario.findOne({ correo });

    if (!user) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
    }

    const valid = await bcrypt.compare(passwordActual, user.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Contraseña actual incorrecta" },
        { status: 400 }
      );
    }

    user.password = await bcrypt.hash(passwordNueva, 12);
    await user.save();

    return NextResponse.json({ mensaje: "Contraseña actualizada correctamente" });
  } catch (error) {
    console.error("ERROR cambiando contraseña:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
