import { NextResponse } from "next/server";
import Lista from "@/models/Lista";
import connectDB from "@/lib/mongodb";

export async function GET(req: Request) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const usuario = searchParams.get("usuario");

  if (!usuario) {
    return NextResponse.json(
      { error: "El parámetro usuario es requerido" },
      { status: 400 }
    );
  }

  const listas = await Lista.find({ usuario });

  return NextResponse.json(listas);
}
