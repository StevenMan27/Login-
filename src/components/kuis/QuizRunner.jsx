import { ArrowLeft, ArrowRight, CheckCircle2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassContainer from '../layout/GlassContainer';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuizRunner({
  questions,
  currentIndex,
  answers,
  onSelectAnswer,
  onNavigate,
  onSubmitQuiz
}) {
  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;
  const selectedOption = answers[currentQ.id];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Status & Pill Navigator */}
      <GlassContainer className="p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs sm:text-sm font-medium text-slate-700">
            Soal <span className="font-mono font-bold text-mineral-900">{currentIndex + 1}</span> dari{' '}
            <span className="font-mono font-bold text-mineral-900">{questions.length}</span>
          </div>
          <div className="text-xs font-mono text-petrol-700 bg-petrol-50 border border-petrol-100 px-3 py-1 rounded-lg">
            Terjawab: {answeredCount}/{questions.length}
          </div>
        </div>

        {/* Clickable Question Pill Grid */}
        <div className="flex flex-wrap gap-1.5" role="navigation" aria-label="Navigasi nomor soal">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const isAnswered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onNavigate(idx)}
                className={`min-w-[38px] min-h-[38px] px-2 rounded-lg font-mono text-xs font-semibold border transition-all ${
                  isCurrent
                    ? 'bg-petrol-600 text-white border-petrol-600 ring-2 ring-petrol-500/30'
                    : isAnswered
                    ? 'bg-teal-50 text-teal-800 border-teal-300'
                    : 'bg-white/75 text-slate-600 border-slate-200 hover:bg-white'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </GlassContainer>

      {/* Active Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          <GlassContainer className="p-5 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium border border-slate-200/80">
                {currentQ.module}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-mono font-semibold border border-amber-200/80">
                {currentQ.difficulty}
              </span>
            </div>

            <h2 className="font-display text-lg sm:text-xl font-bold text-mineral-900 leading-snug whitespace-pre-line">
              {currentQ.question}
            </h2>

            <div className="space-y-2.5">
              {currentQ.options.map((optText, idx) => {
                const isSelected = selectedOption === idx;
                return (
                  <motion.button
                    key={`${currentQ.id}_opt_${idx}`}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectAnswer(currentQ.id, idx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border min-h-[52px] flex items-start gap-3 transition-all ${
                      isSelected
                        ? 'bg-petrol-50/95 border-petrol-600 ring-2 ring-petrol-500/25 shadow-sm'
                        : 'bg-white/75 border-slate-200/90 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`flex-shrink-0 w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center border ${
                        isSelected
                          ? 'bg-petrol-600 text-white border-petrol-600'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className="text-sm sm:text-base text-slate-800 leading-relaxed flex-1">
                      {optText}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-petrol-600 flex-shrink-0 mt-0.5" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </GlassContainer>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => onNavigate(currentIndex - 1)}
            className="flex-1 sm:flex-none min-h-[46px] px-4 py-2.5 rounded-xl glass-panel-subtle text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-white inline-flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            disabled={currentIndex === questions.length - 1}
            onClick={() => onNavigate(currentIndex + 1)}
            className="flex-1 sm:flex-none min-h-[46px] px-4 py-2.5 rounded-xl glass-panel-subtle text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-white inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>Berikutnya</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          disabled={!allAnswered}
          onClick={onSubmitQuiz}
          className={`min-h-[48px] px-6 py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition-all ${
            allAnswered
              ? 'bg-teal-700 hover:bg-teal-800 text-white shadow-sm'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>
            {allAnswered
              ? 'Selesaikan & Lihat Pembahasan'
              : `Jawab Semua Soal (${answeredCount}/${questions.length})`}
          </span>
        </button>
      </div>
    </div>
  );
}
