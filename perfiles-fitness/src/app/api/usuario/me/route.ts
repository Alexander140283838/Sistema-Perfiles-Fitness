export const dynamic = "force-dynamic";

import { NextResponse, NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Usuario from "@/models/usuario";

export async function GET(req: NextRequest) {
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

    const user = await Usuario.findOne(
      { correo },
      "-password -spotify_access_token -spotify_refresh_token"
    );

    if (!user) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("ERROR en /me:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
