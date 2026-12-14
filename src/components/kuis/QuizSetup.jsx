import { Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import GlassContainer from '../layout/GlassContainer';

const QUESTION_COUNTS = [10, 15, 20];

export default function QuizSetup({
  modulesList,
  selectedScope,
  onSelectScope,
  selectedCount,
  onSelectCount,
  unseenCount,
  scopeTotal,
  onStartQuiz,
  onResetSeen
}) {
  return (
    <GlassContainer animate className="p-5 sm:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-petrol-700 mb-1.5">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Konfigurasi Sesi Kuis Acak</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-mineral-900">
            Uji Pemahaman Logika Informatika
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Pilih ruang lingkup materi dan jumlah soal. Sistem menggunakan pengacakan Fisher-Yates dan menyimpan riwayat soal yang sudah dikerjakan agar setiap sesi selalu menyajikan soal baru.
          </p>
        </div>
      </div>

      {/* Scope Selector */}
      <div className="space-y-2.5">
        <label className="block text-sm font-semibold text-mineral-900">
          1. Ruang Lingkup Materi
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {modulesList.map((item) => {
            const active = selectedScope === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectScope(item.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl border min-h-[44px] flex items-center justify-between gap-2 transition-all ${
                  active
                    ? 'bg-petrol-600 text-white border-petrol-600 shadow-sm'
                    : 'bg-white/70 text-slate-700 border-slate-200/80 hover:bg-white'
                }`}
              >
                <span className="text-xs sm:text-sm font-medium truncate">
                  {item.label}
                </span>
                <span
                  className={`font-mono text-xs px-2 py-0.5 rounded-md flex-shrink-0 ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Count Selector */}
      <div className="space-y-2.5">
        <label className="block text-sm font-semibold text-mineral-900">
          2. Jumlah Soal per Sesi
        </label>
        <div className="grid grid-cols-3 gap-3">
          {QUESTION_COUNTS.map((cnt) => {
            const active = selectedCount === cnt;
            return (
              <button
                key={cnt}
                type="button"
                onClick={() => onSelectCount(cnt)}
                className={`min-h-[48px] rounded-xl border font-mono text-sm font-semibold transition-all ${
                  active
                    ? 'bg-petrol-600 text-white border-petrol-600 shadow-sm'
                    : 'bg-white/70 text-slate-700 border-slate-200/80 hover:bg-white'
                }`}
              >
                {cnt} Soal
              </button>
            );
          })}
        </div>
      </div>

      {/* Pool status & Reset */}
      <div className="rounded-xl bg-white/60 border border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-slate-700">
          <span className="font-semibold text-mineral-900">Sisa soal belum dikerjakan:</span>{' '}
          <span className="font-mono font-bold text-petrol-700">
            {unseenCount} / {scopeTotal}
          </span>
          <p className="text-xs text-slate-500 mt-0.5">
            Jika sisa soal kurang dari {selectedCount}, bank soal pada cakupan ini akan di-reset otomatis setelah sisa soal terpakai.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetSeen}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white/80 hover:bg-white text-xs font-medium text-slate-700 min-h-[44px] flex-shrink-0 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Pool Soal</span>
        </button>
      </div>

      {/* Start CTA */}
      <button
        type="button"
        onClick={onStartQuiz}
        className="w-full min-h-[50px] rounded-xl bg-petrol-600 hover:bg-petrol-700 text-white font-display font-bold text-base shadow-sm flex items-center justify-center gap-2 transition-colors"
      >
        <Play className="w-4 h-4 fill-current" />
        <span>Mulai Kuis ({selectedCount} Soal Acak)</span>
      </button>
    </GlassContainer>
  );
}
