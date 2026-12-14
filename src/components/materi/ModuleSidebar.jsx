import { CheckCircle2, Circle, Search, X } from 'lucide-react';
import GlassContainer from '../layout/GlassContainer';

export default function ModuleSidebar({
  modules,
  activeModuleId,
  onSelectModule,
  completedModules,
  searchQuery,
  onSearchChange
}) {
  const completedCount = completedModules.length;

  return (
    <GlassContainer className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-sm text-mineral-900">
            Daftar Modul (W1–W12)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {completedCount} dari {modules.length} modul selesai
          </p>
        </div>
        <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-petrol-50 text-petrol-700 border border-petrol-100">
          {Math.round((completedCount / modules.length) * 100)}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 rounded-full bg-slate-200/80 overflow-hidden">
        <div
          className="h-full rounded-full bg-petrol-600 transition-all duration-300"
          style={{ width: `${(completedCount / modules.length) * 100}%` }}
        />
      </div>

      {/* Search Box */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari topik, rumus, atau istilah..."
          className="w-full min-h-[44px] pl-9 pr-8 py-2 text-sm rounded-xl bg-white/80 border border-slate-200/90 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-petrol-500/40"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Module List */}
      <ul className="space-y-1.5">
        {modules.map((mod) => {
          const isActive = mod.id === activeModuleId;
          const isDone = completedModules.includes(mod.id);
          return (
            <li key={mod.id}>
              <button
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl min-h-[44px] flex items-start gap-2.5 transition-all ${
                  isActive
                    ? 'bg-petrol-600 text-white shadow-sm'
                    : 'hover:bg-white/75 text-slate-700'
                }`}
              >
                <span className="mt-0.5 flex-shrink-0">
                  {isDone ? (
                    <CheckCircle2
                      className={`w-4 h-4 ${isActive ? 'text-teal-200' : 'text-teal-700'}`}
                    />
                  ) : (
                    <Circle
                      className={`w-4 h-4 ${isActive ? 'text-white/70' : 'text-slate-300'}`}
                    />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[11px] font-mono font-semibold ${
                      isActive ? 'text-petrol-100' : 'text-petrol-600'
                    }`}
                  >
                    {mod.code} • {mod.readMinutes} mnt
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                    {mod.title}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </GlassContainer>
  );
}
