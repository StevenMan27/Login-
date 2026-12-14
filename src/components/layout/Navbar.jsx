import { NavLink } from 'react-router-dom';
import { BookOpen, CheckSquare, Compass, Sigma } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { to: '/', label: 'Ringkasan', icon: Compass },
  { to: '/materi', label: 'Materi Belajar', icon: BookOpen },
  { to: '/kuis', label: 'Kuis Acak', icon: CheckSquare }
];

export default function Navbar() {
  return (
    <>
      {/* Desktop & Tablet Top Glass Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <div className="mx-auto max-w-6xl glass-panel rounded-2xl px-4 py-2.5 sm:px-6 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2.5 group min-h-[44px]">
            <div className="w-9 h-9 rounded-xl bg-petrol-600 text-white flex items-center justify-center shadow-sm group-hover:bg-petrol-700 transition-colors">
              <Sigma className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-mineral-900 text-sm sm:text-base block">
                Logika Informatika
              </span>
              <span className="text-[11px] text-slate-500 hidden sm:block">
                W1–W12 • Institut Teknologi Del
              </span>
            </div>
          </NavLink>

          <nav className="hidden md:flex items-center gap-1.5" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 min-h-[44px] ${
                      isActive
                        ? 'text-petrol-900'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-white/85 border border-white shadow-sm -z-10"
                        />
                      )}
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-600 bg-white/55 border border-slate-200/80 rounded-xl px-3 py-1.5">
            <span>9 Modul</span>
            <span className="text-slate-300">|</span>
            <span>450 Soal</span>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Glass Bar */}
      <nav
        className="md:hidden fixed bottom-3 left-3 right-3 z-50 glass-panel rounded-2xl px-2 py-1.5 flex items-center justify-around shadow-glass"
        aria-label="Navigasi seluler"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl min-w-[84px] min-h-[44px] text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-petrol-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
