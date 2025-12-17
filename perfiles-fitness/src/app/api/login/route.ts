import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Usuario from "@/models/usuario";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { correo, password } = await req.json();

    if (!correo || !password) {
      return NextResponse.json(
        { error: "Faltan datos" },
        { status: 400 }
      );
    }

    // =============================
    // 1️⃣ Verificar si NO hay usuarios
    // =============================
    const totalUsuarios = await Usuario.countDocuments();

    if (totalUsuarios === 0) {
      console.log("⚠️ No hay usuarios en la DB. Creando ADMIN por defecto...");

      const hash = await bcrypt.hash("admin123", 10);

      await Usuario.create({
        nombre: "Administrador",
        apellidos: "Principal",
        correo: "admin@fitapp.com",
        password: hash,
        rol: "admin",
        telefono: "",
        cp: "",
        imagen: ""
      });

      console.log("✅ Usuario admin creado automáticamente");
    }

    // =============================
    // 2️⃣ Intentar logear
    // =============================
    const user = await Usuario.findOne({
      correo: correo.toLowerCase().trim(),
    });

    if (!user) {
      return NextResponse.json(
        { error: "Usuario no encontrado" },
        { status: 404 }
      );
    }

    const valido = await bcrypt.compare(password, user.password);

    if (!valido) {
      return NextResponse.json(
        { error: "Contraseña incorrecta" },
        { status: 401 }
      );
    }

    // =============================
    // 3️⃣ Login correcto — Guardar cookie
    // =============================
    const res = NextResponse.json({
      mensaje: "Inicio exitoso",
      usuario: {
        correo: user.correo,
        nombre: user.nombre,
        rol: user.rol,
      },
    });

    res.cookies.set("usuario", encodeURIComponent(user.correo), {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;

  } catch (error) {
    console.error("ERROR LOGIN:", error);
    return NextResponse.json(
      { error: "Error interno" },
      { status: 500 }
    );
  }
}
