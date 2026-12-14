const KEYS = {
  COMPLETED_MODULES: 'logika_completed_modules_v1',
  SEEN_QUESTIONS: 'logika_seen_question_ids_v1',
  QUIZ_HISTORY: 'logika_quiz_history_v1'
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika storage penuh atau diblokir oleh mode privat
  }
}

export function getCompletedModules() {
  const data = safeRead(KEYS.COMPLETED_MODULES, []);
  return Array.isArray(data) ? data : [];
}

export function toggleModuleCompletion(moduleId) {
  const current = getCompletedModules();
  const exists = current.includes(moduleId);
  const updated = exists
    ? current.filter((id) => id !== moduleId)
    : [...current, moduleId];
  safeWrite(KEYS.COMPLETED_MODULES, updated);
  return updated;
}

export function getSeenQuestionIds() {
  const data = safeRead(KEYS.SEEN_QUESTIONS, []);
  return Array.isArray(data) ? data : [];
}

export function addSeenQuestionIds(newIds) {
  const current = new Set(getSeenQuestionIds());
  newIds.forEach((id) => current.add(id));
  const updated = Array.from(current);
  safeWrite(KEYS.SEEN_QUESTIONS, updated);
  return updated;
}

export function clearSeenQuestionsForScope(scopeIds) {
  const scopeSet = new Set(scopeIds);
  const current = getSeenQuestionIds();
  const remaining = current.filter((id) => !scopeSet.has(id));
  safeWrite(KEYS.SEEN_QUESTIONS, remaining);
  return remaining;
}

export function resetAllSeenQuestions() {
  safeWrite(KEYS.SEEN_QUESTIONS, []);
  return [];
}

export function getQuizHistory() {
  const data = safeRead(KEYS.QUIZ_HISTORY, []);
  return Array.isArray(data) ? data : [];
}

export function saveQuizAttempt(attempt) {
  const current = getQuizHistory();
  const updated = [attempt, ...current].slice(0, 30);
  safeWrite(KEYS.QUIZ_HISTORY, updated);
  return updated;
}

export function clearAllProgress() {
  safeWrite(KEYS.COMPLETED_MODULES, []);
  safeWrite(KEYS.SEEN_QUESTIONS, []);
  safeWrite(KEYS.QUIZ_HISTORY, []);
}
