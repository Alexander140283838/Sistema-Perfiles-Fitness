// src/models/usuario.ts
import mongoose, { Schema, model, models, Document } from "mongoose";

export interface IUsuario extends Document {
  nombre: string;
  apellidos: string;
  telefono: string;
  correo: string;
  cp: string;
  imagen: string;
  rol: "admin" | "supervisor" | "usuario";
  password: string;
  spotify_access_token?: string;
  spotify_refresh_token?: string;
}

const UsuarioSchema = new Schema<IUsuario>(
  {
    nombre: { type: String, required: true },
    apellidos: { type: String, required: true },

    // 🔥 Campos opcionales → ya no causan errores
    telefono: { type: String, default: "" },
    cp: { type: String, default: "" },
    imagen: { type: String, default: "" },

    correo: { type: String, required: true, unique: true },

    rol: {
      type: String,
      enum: ["admin", "supervisor", "usuario"],
      default: "usuario",
    },

    password: { type: String, required: true },

    spotify_access_token: { type: String, default: "" },
    spotify_refresh_token: { type: String, default: "" },
  },
  { timestamps: true }
);

const Usuario = models.Usuario || model<IUsuario>("Usuario", UsuarioSchema);
export default Usuario;
