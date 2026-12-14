import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Clock, FileText, History } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassContainer from '../components/layout/GlassContainer';
import { MODULES } from '../data/materi';
import { getCompletedModules, getQuizHistory, getSeenQuestionIds } from '../utils/storage';

export default function HomePage() {
  const completedModules = useMemo(() => getCompletedModules(), []);
  const seenQuestions = useMemo(() => getSeenQuestionIds(), []);
  const quizHistory = useMemo(() => getQuizHistory(), []);

  const totalReadMinutes = useMemo(
    () => MODULES.reduce((sum, m) => sum + m.readMinutes, 0),
    []
  );

  const avgAccuracy = useMemo(() => {
    if (quizHistory.length === 0) return null;
    const sum = quizHistory.reduce((acc, item) => acc + item.accuracy, 0);
    return Math.round(sum / quizHistory.length);
  }, [quizHistory]);

  return (
    <div className="space-y-8">
      {/* Editorial Hero Section */}
      <GlassContainer animate className="p-6 sm:p-10">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-petrol-50 border border-petrol-200/80 text-petrol-800 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5" />
            <span>Materi Terstruktur W1–W5 &amp; W9–W12 • 450 Soal Latihan</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-mineral-900 leading-[1.15]">
            Pusat Belajar &amp; Evaluasi Logika Informatika
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed prose-width">
            Seluruh konsep dari 9 dokumen kuliah dirangkum menjadi modul terstruktur lengkap dengan diagram alur interaktif, analogi kasus nyata, serta mesin kuis acak non-berulang dengan pembahasan per opsi jawaban.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to="/materi"
              className="min-h-[48px] px-6 py-3 rounded-xl bg-petrol-600 hover:bg-petrol-700 text-white font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>Mulai Pelajari Materi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/kuis"
              className="min-h-[48px] px-6 py-3 rounded-xl bg-white/80 hover:bg-white border border-slate-300 text-mineral-900 font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <CheckSquare className="w-4 h-4 text-petrol-600" />
              <span>Ambil Kuis Acak (450 Soal)</span>
            </Link>
          </div>
        </div>
      </GlassContainer>

      {/* Live Study Telemetry */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassContainer subtle className="p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-petrol-50 border border-petrol-100 text-petrol-700 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Progres Modul</p>
            <p className="font-mono text-2xl font-bold text-mineral-900 mt-0.5">
              {completedModules.length} / {MODULES.length}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Modul ditandai selesai</p>
          </div>
        </GlassContainer>

        <GlassContainer subtle className="p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center flex-shrink-0">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Cakupan Bank Soal</p>
            <p className="font-mono text-2xl font-bold text-mineral-900 mt-0.5">
              {seenQuestions.length} / 450
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Soal sudah dikerjakan</p>
          </div>
        </GlassContainer>

        <GlassContainer subtle className="p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
            <History className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Rata-rata Skor Kuis</p>
            <p className="font-mono text-2xl font-bold text-mineral-900 mt-0.5">
              {avgAccuracy !== null ? `${avgAccuracy}%` : '—'}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Dari {quizHistory.length} sesi kuis tersimpan
            </p>
          </div>
        </GlassContainer>

        <GlassContainer subtle className="p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Estimasi Durasi Baca</p>
            <p className="font-mono text-2xl font-bold text-mineral-900 mt-0.5">
              {totalReadMinutes} mnt
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Total seluruh 9 modul</p>
          </div>
        </GlassContainer>
      </div>

      {/* Curriculum Map */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-mineral-900">
              Peta Kurikulum Sumber Materi
            </h2>
            <p className="text-sm text-slate-600">
              Klik modul mana saja untuk langsung membuka ringkasan teori, diagram visual, dan latihan mandiri.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map((mod, idx) => {
            const isDone = completedModules.includes(mod.id);
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
              >
                <Link
                  to={`/materi?mod=${mod.id}`}
                  className="block h-full glass-panel rounded-2xl p-5 hover:shadow-glass-hover transition-all group"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-petrol-50 text-petrol-700 border border-petrol-100">
                      {mod.code} • {mod.sourceFile}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Selesai
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-slate-500">
                        {mod.readMinutes} mnt
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-base text-mineral-900 group-hover:text-petrol-700 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
                    {mod.summary}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recent Quiz History */}
      {quizHistory.length > 0 && (
        <GlassContainer className="p-5 sm:p-6 space-y-3">
          <h2 className="font-display font-bold text-base text-mineral-900">
            Riwayat Kuis Terakhir
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 text-slate-500">
                  <th className="py-2 pr-4 font-semibold">Waktu</th>
                  <th className="py-2 pr-4 font-semibold">Cakupan</th>
                  <th className="py-2 pr-4 font-semibold">Skor</th>
                  <th className="py-2 font-semibold">Akurasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60">
                {quizHistory.slice(0, 5).map((h, i) => (
                  <tr key={`${h.timestamp}_${i}`} className="text-slate-700">
                    <td className="py-2.5 pr-4 font-mono text-xs">{h.dateLabel}</td>
                    <td className="py-2.5 pr-4 font-medium">{h.scopeLabel}</td>
                    <td className="py-2.5 pr-4 font-mono">
                      {h.correctCount}/{h.total}
                    </td>
                    <td className="py-2.5 font-mono font-bold text-petrol-700">
                      {h.accuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassContainer>
      )}
    </div>
  );
}
