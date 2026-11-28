// POST /api/quiz/answer : simpan satu jawaban pengunjung
import { NextResponse, type NextRequest } from "next/server";
import { errorResponse, readJson } from "@/lib/adminApi";
import { recordQuizAnswer } from "@/lib/repository";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    return NextResponse.json(await recordQuizAnswer(await readJson(req)));
  } catch (error) {
    return errorResponse(error);
  }
}