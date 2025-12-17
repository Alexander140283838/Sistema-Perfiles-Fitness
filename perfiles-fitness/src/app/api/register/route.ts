// src/app/api/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Usuario from "@/models/usuario";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { nombre, apellidos, correo, password } = await req.json();

    if (!nombre || !apellidos || !correo || !password) {
      return NextResponse.json(
        { error: "Faltan datos" },
        { status: 400 }
      );
    }

    const existe = await Usuario.findOne({ correo: correo.toLowerCase().trim() });

    if (existe) {
      return NextResponse.json(
        { error: "El correo ya está registrado" },
        { status: 409 }
      );
    }

    const hashed = await bcrypt.hash(password, 10);

    const nuevo = await Usuario.create({
      nombre,
      apellidos,
      correo: correo.toLowerCase().trim(),
      password: hashed,

      
      telefono: "",
      cp: "",
      imagen: "",
      rol: "usuario",
    });

    return NextResponse.json(
      { mensaje: "Usuario creado correctamente", usuario: nuevo._id },
      { status: 201 }
    );

  } catch (error) {
    console.error("❌ ERROR REGISTER:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
