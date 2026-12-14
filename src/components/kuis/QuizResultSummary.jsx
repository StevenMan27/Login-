import { Award, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassContainer from '../layout/GlassContainer';

export default function QuizResultSummary({
  questions,
  answers,
  poolResetOccurred,
  onRetakeNewQuiz,
  onBackToSetup
}) {
  const total = questions.length;
  const correctCount = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const accuracy = Math.round((correctCount / total) * 100);

  // Per-module breakdown
  const breakdownMap = {};
  questions.forEach((q) => {
    if (!breakdownMap[q.module]) {
      breakdownMap[q.module] = { module: q.module, total: 0, correct: 0 };
    }
    breakdownMap[q.module].total += 1;
    if (answers[q.id] === q.correctIndex) {
      breakdownMap[q.module].correct += 1;
    }
  });
  const breakdown = Object.values(breakdownMap);

  return (
    <GlassContainer animate className="p-5 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200/70 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
            <Award className="w-4 h-4" />
            <span>Hasil Evaluasi Kuis</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-mineral-900">
            Skor Kamu: {correctCount} / {total} ({accuracy}%)
          </h1>
          <p className="text-sm text-slate-600 max-w-xl">
            {accuracy >= 80
              ? 'Penguasaan konsep logika sangat kuat. Tinjau kembali pembahasan di bawah untuk memperkokoh pemahaman.'
              : accuracy >= 60
              ? 'Pemahaman dasar sudah baik. Periksa opsi yang keliru di pembahasan bawah untuk menutup celah konsep.'
              : 'Pelajari kembali bagian penjelasan di bawah dan ulangi sesi materi terkait sebelum mengambil kuis acak baru.'}
          </p>
          {poolResetOccurred && (
            <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 inline-block">
              Seluruh soal pada cakupan ini telah diselesaikan; pool soal di-reset otomatis untuk putaran baru.
            </p>
          )}
        </div>

        {/* Animated Accuracy Circle */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="10"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={accuracy >= 70 ? '#0F766E' : '#1B6B93'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={264}
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 264 - (264 * accuracy) / 100 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </svg>
            <span className="absolute font-mono font-bold text-xl text-mineral-900">
              {accuracy}%
            </span>
          </div>
        </div>
      </div>

      {/* Per-Module Accuracy Breakdown */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-sm text-mineral-900">
          Akurasi per Modul pada Sesi Ini
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {breakdown.map((item) => {
            const pct = Math.round((item.correct / item.total) * 100);
            return (
              <div
                key={item.module}
                className="rounded-xl bg-white/70 border border-slate-200/80 p-3 flex items-center justify-between gap-2"
              >
                <span className="text-xs font-medium text-slate-700 truncate">
                  {item.module}
                </span>
                <span className="font-mono text-xs font-bold text-petrol-700 flex-shrink-0">
                  {item.correct}/{item.total} ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="button"
          onClick={onRetakeNewQuiz}
          className="flex-1 min-h-[48px] px-5 py-2.5 rounded-xl bg-petrol-600 hover:bg-petrol-700 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Ambil Kuis Baru (Soal Acak Lainnya)</span>
        </button>
        <button
          type="button"
          onClick={onBackToSetup}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white/80 hover:bg-white border border-slate-300 text-slate-800 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Ubah Pengaturan Kuis</span>
        </button>
      </div>
    </GlassContainer>
  );
}
