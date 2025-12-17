import { NextResponse } from "next/server";
import Lista from "@/models/Lista";
import connectDB from "@/lib/mongodb";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  
  const { id } = await context.params;

  const lista: any = await Lista.findById(id).lean();

  if (!lista) {
    return NextResponse.json(
      { error: "Lista no encontrada" },
      { status: 404 }
    );
  }

  
  if (!Array.isArray(lista.canciones)) {
    lista.canciones = [];
  }

  return NextResponse.json(lista);
}
