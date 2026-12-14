import { CheckCircle2, XCircle } from 'lucide-react';
import GlassContainer from '../layout/GlassContainer';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuizExplanationList({ questions, answers }) {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-bold text-mineral-900">
        Pembahasan Lengkap per Soal
      </h2>

      {questions.map((q, qIdx) => {
        const userChoice = answers[q.id];
        const isCorrect = userChoice === q.correctIndex;

        return (
          <GlassContainer key={q.id} className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                  Soal {qIdx + 1}
                </span>
                <span className="text-slate-600 font-medium">{q.module}</span>
              </div>

              {isCorrect ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Jawaban Benar
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-200">
                  <XCircle className="w-3.5 h-3.5" />
                  Jawaban Salah
                </span>
              )}
            </div>

            <h3 className="font-display font-bold text-base sm:text-lg text-mineral-900 leading-snug whitespace-pre-line">
              {q.question}
            </h3>

            {/* Options Review */}
            <div className="space-y-2">
              {q.options.map((optText, optIdx) => {
                const isThisCorrect = optIdx === q.correctIndex;
                const isUserPick = optIdx === userChoice;
                const reason = q.optionReasons?.[optIdx];

                let cardStyle = 'bg-white/60 border-slate-200/80';
                if (isThisCorrect) {
                  cardStyle = 'bg-teal-50/85 border-teal-300';
                } else if (isUserPick && !isThisCorrect) {
                  cardStyle = 'bg-rose-50/85 border-rose-300';
                }

                return (
                  <div key={`${q.id}_rev_${optIdx}`} className={`rounded-xl border p-3.5 ${cardStyle}`}>
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`flex-shrink-0 w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center ${
                          isThisCorrect
                            ? 'bg-teal-700 text-white'
                            : isUserPick
                            ? 'bg-rose-700 text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {OPTION_LABELS[optIdx]}
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-mineral-900">
                            {optText}
                          </span>
                          {isThisCorrect && (
                            <span className="text-[11px] font-mono font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded">
                              Kunci Jawaban
                            </span>
                          )}
                          {isUserPick && (
                            <span className="text-[11px] font-mono font-bold text-slate-700 bg-white/90 border border-slate-300 px-2 py-0.5 rounded">
                              Pilihanmu
                            </span>
                          )}
                        </div>

                        {reason && (
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            <span className="font-semibold">
                              {isThisCorrect ? 'Kenapa Jawaban Ini Benar: ' : 'Kenapa Opsi Ini Salah: '}
                            </span>
                            {reason}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassContainer>
        );
      })}
    </div>
  );
}
