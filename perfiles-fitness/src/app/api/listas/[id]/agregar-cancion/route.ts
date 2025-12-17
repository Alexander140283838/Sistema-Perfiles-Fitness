import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Lista from "@/models/Lista";


export async function POST(req: Request, context: { params: { id: string } }) {
  await connectDB();

  const body = await req.json();       
  const { id } = context.params;       

  
  const lista = await Lista.findById(id);
  if (!lista) {
    return NextResponse.json(
      { error: "Lista no encontrada" },
      { status: 404 }
    );
  }

  
  lista.canciones.push(body);
  await lista.save();

  return NextResponse.json({
    mensaje: "Canción agregada correctamente",
    lista,
  });
}
