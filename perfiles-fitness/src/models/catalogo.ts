import mongoose, { Schema, models } from "mongoose";

const CatalogoSchema = new Schema(
  {
    tipo: {
      type: String,
      required: true, // ej: music_genre, cadence, intensity, resistance
    },
    nombre: {
      type: String,
      required: true,
    },
    spotify_id: {
      type: String, // opcional (cuando venga de Spotify)
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default models.Catalogo ||
  mongoose.model("Catalogo", CatalogoSchema);
