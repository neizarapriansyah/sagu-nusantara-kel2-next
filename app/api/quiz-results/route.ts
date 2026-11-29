// POST /api/quiz-results : menyimpan hasil quiz pengunjung (publik, tidak perlu login)
import { NextResponse, type NextRequest } from "next/server";
import { errorResponse, readJson } from "@/lib/adminApi";
import { saveQuizResult } from "@/lib/repository";

export async function POST(req: NextRequest) {
  try {
    const result = await saveQuizResult(await readJson(req));
    return NextResponse.json({ result }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
