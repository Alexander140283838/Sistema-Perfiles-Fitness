import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Lista from "@/models/Lista";

export async function GET() {
  await connectDB();

  
  const listas = await Lista.find()
    .sort({ createdAt: -1 }) 
    .limit(6)
    .lean();

  return NextResponse.json(listas);
}
