export default function Footer() {
  return (
    <footer className="mt-12 pb-24 md:pb-8 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl glass-panel-subtle rounded-2xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-600">
        <div>
          <span className="font-semibold text-slate-800">Logika Informatika Study Hub</span>
          <span className="mx-2 text-slate-300">•</span>
          <span>Disusun dari seluruh materi W1–W5 &amp; W9–W12 (Ana Muliyana, IT Del)</span>
        </div>
        <div className="font-mono text-slate-500">
          Statis 100% • Penyimpanan Lokal (localStorage)
        </div>
      </div>
    </footer>
  );
}
