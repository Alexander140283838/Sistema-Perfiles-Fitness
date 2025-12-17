import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import dbConnect from "@/lib/mongodb";
import Usuario from "@/models/usuario";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 🔐 Obtener username desde cookie REAL
async function getUsernameFromSession(): Promise<string | null> {
  const cookieStore = await cookies();
  const username = cookieStore.get("usuario")?.value;
  return username || null;
}

export async function POST(req: Request) {
  try {
    const username = await getUsernameFromSession();

    if (!username) {
      return NextResponse.json(
        { ok: false, error: "No autenticado" },
        { status: 401 }
      );
    }

    await dbConnect();

    // 🔎 Buscar usuario por username/correo
    const user = await Usuario.findOne({
      $or: [{ correo: username }, { nombre: username }]
    });

    if (!user) {
      return NextResponse.json(
        { ok: false, error: "Usuario no encontrado" },
        { status: 404 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { ok: false, error: "No se recibió archivo" },
        { status: 400 }
      );
    }

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        { ok: false, error: "Formato no permitido" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const ext =
      file.type === "image/png"
        ? "png"
        : file.type === "image/webp"
        ? "webp"
        : "jpg";

    const fileName = `avatar_${user._id}_${Date.now()}.${ext}`;
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "usuarios"
    );

    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);

    const publicUrl = `/uploads/usuarios/${fileName}`;

    user.imagen = publicUrl;
    await user.save();

    return NextResponse.json({
      ok: true,
      imagen: publicUrl,
      message: "Avatar actualizado",
    });
  } catch (error) {
    console.error("UPLOAD AVATAR ERROR:", error);
    return NextResponse.json(
      { ok: false, error: "Error al subir imagen" },
      { status: 500 }
    );
  }
}
