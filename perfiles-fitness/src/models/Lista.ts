import mongoose from "mongoose";

const CancionSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  artista: { type: String, required: true },
  spotify_id: { type: String, required: true },
  image: String,
  bpm: Number,
  duracion_ms: Number,
});

const ListaSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  canciones: [CancionSchema],
});

export default mongoose.models.Lista || mongoose.model("Lista", ListaSchema);
