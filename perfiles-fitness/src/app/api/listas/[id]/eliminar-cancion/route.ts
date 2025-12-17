import { NextResponse } from "next/server";
import Lista from "@/models/Lista";
import connectDB from "@/lib/mongodb";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await context.params;

  const body: any = await req.json();
  const { spotify_id } = body;

  const lista: any = await Lista.findById(id);

  if (!lista) {
    return NextResponse.json(
      { error: "Lista no encontrada" },
      { status: 404 }
    );
  }

 
  lista.canciones = (lista.canciones || []).filter(
    (c: any) => c.spotify_id !== spotify_id
  );

  await lista.save();

  return NextResponse.json({ mensaje: "Canción eliminada", lista });
}
