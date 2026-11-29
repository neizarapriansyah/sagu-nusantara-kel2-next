"use client";

import { useCallback, useEffect, useState } from "react";
import { adminFetch, errorMessage } from "@/lib/adminClient";
import type { QuizResult } from "@/lib/types";

type AdminQuizResultsViewProps = {
  onConfirm: (message: string, okLabel?: string) => Promise<boolean>;
  onToast: (message: string, type?: "success" | "error") => void;
};

const timeFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeStyle: "short" });

const formatTime = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : timeFormatter.format(d);
};

// halaman riwayat hasil quiz pengunjung: tanggal, jumlah benar, jumlah salah, skor.
// datanya diambil dari server setiap halaman ini dibuka, jadi selalu yang terbaru
export default function AdminQuizResultsView({ onConfirm, onToast }: AdminQuizResultsViewProps) {
  const [results, setResults] = useState<QuizResult[] | null>(null);

  const load = useCallback(async () => {
    try {
      setResults((await adminFetch<{ results: QuizResult[] }>("/api/admin/quiz-results")).results);
    } catch (err) {
      setResults([]);
      onToast(errorMessage(err), "error");
    }
  }, [onToast]);

  useEffect(() => {
    load();
  }, [load]);

  async function clearAll() {
    const ok = await onConfirm("Semua riwayat hasil quiz akan dihapus. Tindakan ini tidak bisa dibatalkan.");
    if (!ok) return;
    try {
      await adminFetch("/api/admin/quiz-results", { method: "DELETE" });
      setResults([]);
      onToast("Riwayat hasil quiz dibersihkan.");
    } catch (err) {
      onToast(errorMessage(err), "error");
    }
  }

  if (results === null) {
    return (
      <section className="panel">
        <p className="empty-note">Memuat hasil quiz…</p>
      </section>
    );
  }

  const total = results.length;
  const average = total ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / total) : 0;
  const best = total ? Math.max(...results.map((r) => r.score)) : 0;

  return (
    <>
      <section className="stats row g-3 row-cols-2 row-cols-sm-3" aria-label="Ringkasan hasil quiz">
        <div className="col">
          <div className="stat">
            <span className="stat__num">{total}</span>
            <span className="stat__label">Total pengerjaan</span>
          </div>
        </div>
        <div className="col">
          <div className="stat">
            <span className="stat__num">{average}</span>
            <span className="stat__label">Rata-rata skor</span>
          </div>
        </div>
        <div className="col">
          <div className="stat">
            <span className="stat__num">{best}</span>
            <span className="stat__label">Skor tertinggi</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel__toolbar">
          <p className="panel__note">Riwayat hasil quiz dari semua pengunjung.</p>
          {total > 0 && (
            <button type="button" className="btn btn-danger btn-sm" onClick={clearAll}>
              Hapus semua riwayat
            </button>
          )}
        </div>

        <div className="table-responsive">
          <table className="table table-hover data-table">
            <thead>
              <tr>
                <th scope="col">Tanggal</th>
                <th scope="col">Benar</th>
                <th scope="col">Salah</th>
                <th scope="col">Skor</th>
              </tr>
            </thead>
            <tbody>
              {total === 0 ? (
                <tr className="data-table__empty">
                  <td colSpan={4}>Belum ada yang menyelesaikan quiz.</td>
                </tr>
              ) : (
                results.map((r) => (
                  <tr key={r.id}>
                    <td data-label="Tanggal">
                      <time dateTime={r.time}>{formatTime(r.time)}</time>
                    </td>
                    <td data-label="Benar">{r.correct}</td>
                    <td data-label="Salah">{r.wrong}</td>
                    <td data-label="Skor">
                      {r.score} / 100
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="panel__count">{total} pengerjaan</p>
      </section>
    </>
  );
}
