/**
 * Fisher-Yates shuffle (unbiased in-place permutation on a shallow copy)
 */
export function fisherYatesShuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Mengacak urutan opsi A/B/C/D sambil menjaga pemetaan yang akurat
 * antara setiap opsi salah dengan penjelasan spesifiknya di whyOthersWrong.
 */
export function shuffleQuestionOptions(question) {
  let wrongCursor = 0;
  const tagged = question.options.map((text, idx) => {
    const isCorrect = idx === question.correctIndex;
    const reason = isCorrect
      ? question.explanation.whyCorrect
      : question.explanation.whyOthersWrong[wrongCursor++] ||
        'Opsi ini tidak sesuai dengan konsep atau aturan pada materi.';
    return {
      text,
      isCorrect,
      reason
    };
  });

  const shuffled = fisherYatesShuffle(tagged);
  const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);

  return {
    ...question,
    options: shuffled.map((item) => item.text),
    correctIndex: newCorrectIndex,
    optionReasons: shuffled.map((item) => item.reason)
  };
}

/**
 * Mengambil N soal acak yang belum pernah dilihat untuk ruang lingkup modul tertentu.
 * Jika sisa soal yang belum dilihat lebih sedikit dari jumlah yang diminta,
 * seluruh sisa soal diambil terlebih dahulu, lalu pool di-reset otomatis untuk mengisi sisanya.
 */
export function buildQuizSession(allQuestions, scopeModule, count, seenIds = []) {
  const pool =
    scopeModule === 'all'
      ? allQuestions
      : allQuestions.filter((q) => q.module === scopeModule);

  const targetCount = Math.min(count, pool.length);
  const seenSet = new Set(seenIds);

  const unseen = pool.filter((q) => !seenSet.has(q.id));
  let selected = [];
  let poolResetOccurred = false;
  let nextSeenIds = [...seenIds];

  if (unseen.length >= targetCount) {
    selected = fisherYatesShuffle(unseen).slice(0, targetCount);
    const merged = new Set(nextSeenIds);
    selected.forEach((q) => merged.add(q.id));
    nextSeenIds = Array.from(merged);
  } else {
    poolResetOccurred = true;
    const firstBatch = fisherYatesShuffle(unseen);
    const firstBatchIds = new Set(firstBatch.map((q) => q.id));
    const remainingPool = pool.filter((q) => !firstBatchIds.has(q.id));
    const needed = targetCount - firstBatch.length;
    const secondBatch = fisherYatesShuffle(remainingPool).slice(0, needed);

    selected = [...firstBatch, ...secondBatch];

    // Reset riwayat soal terlihat hanya untuk scope ini, lalu catat batch baru
    const poolIds = new Set(pool.map((q) => q.id));
    const outsideScope = nextSeenIds.filter((id) => !poolIds.has(id));
    nextSeenIds = [...outsideScope, ...selected.map((q) => q.id)];
  }

  return {
    questions: selected.map(shuffleQuestionOptions),
    poolResetOccurred,
    nextSeenIds,
    scopeTotal: pool.length,
    unseenBeforeDraw: unseen.length
  };
}
