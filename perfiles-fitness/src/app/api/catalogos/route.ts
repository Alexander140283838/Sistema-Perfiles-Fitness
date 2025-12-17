import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Catalogo from "@/models/catalogo";

export const dynamic = "force-dynamic";

// =====================
// GET → LISTAR
// =====================
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const tipo = searchParams.get("tipo");

    const filtro = tipo ? { tipo } : {};

    const registros = await Catalogo.find(filtro)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ registros });
  } catch (error) {
    console.error("ERROR GET catalogos:", error);
    return NextResponse.json(
      { error: "Error al obtener catálogos" },
      { status: 500 }
    );
  }
}

// =====================
// POST → CREAR
// =====================
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { tipo, nombre, spotify_id } = body;

    if (!tipo || !nombre) {
      return NextResponse.json(
        { error: "tipo y nombre son obligatorios" },
        { status: 400 }
      );
    }

    const nuevo = await Catalogo.create({
      tipo,
      nombre,
      spotify_id: spotify_id || null,
    });

    return NextResponse.json(
      { mensaje: "Catálogo creado", registro: nuevo },
      { status: 201 }
    );
  } catch (error) {
    console.error("ERROR POST catalogos:", error);
    return NextResponse.json(
      { error: "Error al crear catálogo" },
      { status: 500 }
    );
  }
}

// =====================
// PUT → EDITAR
// =====================
export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Falta id" },
        { status: 400 }
      );
    }

    const body = await req.json();
    delete body._id;

    const actualizado = await Catalogo.findByIdAndUpdate(
      id,
      body,
      { new: true }
    );

    if (!actualizado) {
      return NextResponse.json(
        { error: "Registro no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      mensaje: "Catálogo actualizado",
      registro: actualizado,
    });
  } catch (error) {
    console.error("ERROR PUT catalogos:", error);
    return NextResponse.json(
      { error: "Error al actualizar catálogo" },
      { status: 500 }
    );
  }
}

// =====================
// DELETE → ELIMINAR
// =====================
export async function DELETE(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Falta id" },
        { status: 400 }
      );
    }

    const eliminado = await Catalogo.findByIdAndDelete(id);

    if (!eliminado) {
      return NextResponse.json(
        { error: "Registro no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      mensaje: "Catálogo eliminado",
    });
  } catch (error) {
    console.error("ERROR DELETE catalogos:", error);
    return NextResponse.json(
      { error: "Error al eliminar catálogo" },
      { status: 500 }
    );
  }
}
