// GET /api/admin/quiz-results : riwayat hasil quiz pengunjung, DELETE : bersihkan semua riwayat
import { adminRoute } from "@/lib/adminApi";
import { clearQuizResults, getQuizResults } from "@/lib/repository";

export const dynamic = "force-dynamic";

export const GET = adminRoute(async () => ({ results: await getQuizResults() }));

export const DELETE = adminRoute(async () => {
  await clearQuizResults();
  return { ok: true };
});
