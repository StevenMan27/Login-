import { useMemo, useState } from 'react';
import { ALL_QUESTIONS, QUESTION_MODULES } from '../data/questions';
import { buildQuizSession } from '../utils/quizRandomizer';
import {
  addSeenQuestionIds,
  clearSeenQuestionsForScope,
  getSeenQuestionIds,
  saveQuizAttempt
} from '../utils/storage';
import QuizSetup from '../components/kuis/QuizSetup';
import QuizRunner from '../components/kuis/QuizRunner';
import QuizResultSummary from '../components/kuis/QuizResultSummary';
import QuizExplanationList from '../components/kuis/QuizExplanationList';

export default function KuisPage() {
  const [phase, setPhase] = useState('setup'); // 'setup' | 'running' | 'review'
  const [selectedScope, setSelectedScope] = useState('all');
  const [selectedCount, setSelectedCount] = useState(10);
  const [seenIds, setSeenIds] = useState(() => getSeenQuestionIds());

  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [poolResetOccurred, setPoolResetOccurred] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const scopePool = useMemo(() => {
    return selectedScope === 'all'
      ? ALL_QUESTIONS
      : ALL_QUESTIONS.filter((q) => q.module === selectedScope);
  }, [selectedScope]);

  const unseenCount = useMemo(() => {
    const seenSet = new Set(seenIds);
    return scopePool.filter((q) => !seenSet.has(q.id)).length;
  }, [scopePool, seenIds]);

  function startNewSession() {
    const result = buildQuizSession(ALL_QUESTIONS, selectedScope, selectedCount, seenIds);
    setSessionQuestions(result.questions);
    setPoolResetOccurred(result.poolResetOccurred);
    setAnswers({});
    setCurrentIndex(0);
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleResetSeenForScope() {
    const idsInScope = scopePool.map((q) => q.id);
    const remaining = clearSeenQuestionsForScope(idsInScope);
    setSeenIds(remaining);
  }

  function handleSelectAnswer(questionId, optionIndex) {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  function handleSubmitQuiz() {
    // Simpan ID soal yang baru selesai dikerjakan ke localStorage (anti pengulangan)
    const drawnIds = sessionQuestions.map((q) => q.id);
    const poolIds = scopePool.map((q) => q.id);

    let updatedSeen;
    if (poolResetOccurred) {
      clearSeenQuestionsForScope(poolIds);
      updatedSeen = addSeenQuestionIds(drawnIds);
    } else {
      updatedSeen = addSeenQuestionIds(drawnIds);
    }
    setSeenIds(updatedSeen);

    const correctCount = sessionQuestions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const total = sessionQuestions.length;
    const accuracy = Math.round((correctCount / total) * 100);
    const scopeMeta = QUESTION_MODULES.find((m) => m.id === selectedScope);

    const now = new Date();
    saveQuizAttempt({
      timestamp: now.toISOString(),
      dateLabel: now.toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      }),
      scopeLabel: scopeMeta ? scopeMeta.label : selectedScope,
      correctCount,
      total,
      accuracy
    });

    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="space-y-6">
      {phase === 'setup' && (
        <QuizSetup
          modulesList={QUESTION_MODULES}
          selectedScope={selectedScope}
          onSelectScope={setSelectedScope}
          selectedCount={selectedCount}
          onSelectCount={setSelectedCount}
          unseenCount={unseenCount}
          scopeTotal={scopePool.length}
          onStartQuiz={startNewSession}
          onResetSeen={handleResetSeenForScope}
        />
      )}

      {phase === 'running' && sessionQuestions.length > 0 && (
        <QuizRunner
          questions={sessionQuestions}
          currentIndex={currentIndex}
          answers={answers}
          onSelectAnswer={handleSelectAnswer}
          onNavigate={setCurrentIndex}
          onSubmitQuiz={handleSubmitQuiz}
        />
      )}

      {phase === 'review' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <QuizResultSummary
            questions={sessionQuestions}
            answers={answers}
            poolResetOccurred={poolResetOccurred}
            onRetakeNewQuiz={startNewSession}
            onBackToSetup={() => setPhase('setup')}
          />
          <QuizExplanationList questions={sessionQuestions} answers={answers} />
        </div>
      )}
    </div>
  );
}
