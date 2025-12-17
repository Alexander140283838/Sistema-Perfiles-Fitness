// src/app/api/listas/nueva/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Lista from "@/models/Lista";

export async function POST(req: Request) {
  try {
    const { usuario, nombre, descripcion } = await req.json();
    if (!usuario || !nombre)
      return NextResponse.json(
        { error: "Usuario y nombre son obligatorios" },
        { status: 400 }
      );

    await connectDB();

    const nuevaLista = await Lista.create({
      usuario: usuario.trim(),
      nombre: nombre.trim(),
      descripcion: descripcion?.trim() || "",
      canciones: [],
    });

    return NextResponse.json(nuevaLista);
  } catch (error) {
    console.error("❌ Error creando lista:", error);
    return NextResponse.json({ error: "Error interno al crear la lista" }, { status: 500 });
  }
}
