import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  ListChecks,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import GlassContainer from '../components/layout/GlassContainer';
import ModuleSidebar from '../components/materi/ModuleSidebar';
import RealWorldCallout from '../components/materi/RealWorldCallout';
import ConceptDiagram from '../components/materi/ConceptDiagram';
import { MODULES, getModuleById } from '../data/materi';
import { getCompletedModules, toggleModuleCompletion } from '../utils/storage';

export default function MateriPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('mod') || 'mod1';

  const [activeId, setActiveId] = useState(initialId);
  const [searchQuery, setSearchQuery] = useState('');
  const [completedModules, setCompletedModules] = useState(() => getCompletedModules());
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [revealedExercises, setRevealedExercises] = useState({});

  useEffect(() => {
    const paramId = searchParams.get('mod');
    if (paramId && MODULES.some((m) => m.id === paramId)) {
      setActiveId(paramId);
    }
  }, [searchParams]);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MODULES;
    return MODULES.filter((m) => {
      const hay = [
        m.code,
        m.title,
        m.subtitle,
        m.summary,
        ...m.sections.map((s) => `${s.title} ${s.paragraphs?.join(' ') || ''}`)
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery]);

  const activeModule = useMemo(() => getModuleById(activeId), [activeId]);
  const activeIndex = MODULES.findIndex((m) => m.id === activeModule.id);
  const prevModule = activeIndex > 0 ? MODULES[activeIndex - 1] : null;
  const nextModule = activeIndex < MODULES.length - 1 ? MODULES[activeIndex + 1] : null;
  const isCompleted = completedModules.includes(activeModule.id);

  function handleSelectModule(modId) {
    setActiveId(modId);
    setSearchParams({ mod: modId });
    setMobileDrawerOpen(false);
    setRevealedExercises({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleToggleComplete() {
    const updated = toggleModuleCompletion(activeModule.id);
    setCompletedModules(updated);
  }

  function toggleExercise(idx) {
    const key = `${activeModule.id}_${idx}`;
    setRevealedExercises((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="space-y-5">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen((v) => !v)}
          className="min-h-[44px] px-4 py-2 rounded-xl glass-panel text-sm font-semibold text-mineral-900 inline-flex items-center gap-2"
        >
          {mobileDrawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>Daftar Modul ({activeModule.code})</span>
        </button>

        <Link
          to="/kuis"
          className="min-h-[44px] px-4 py-2 rounded-xl bg-petrol-600 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
        >
          <span>Latihan Kuis</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {mobileDrawerOpen && (
        <div className="lg:hidden">
          <ModuleSidebar
            modules={filteredModules}
            activeModuleId={activeModule.id}
            onSelectModule={handleSelectModule}
            completedModules={completedModules}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
          <ModuleSidebar
            modules={filteredModules}
            activeModuleId={activeModule.id}
            onSelectModule={handleSelectModule}
            completedModules={completedModules}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </aside>

        {/* Main Content Column */}
        <motion.main
          key={activeModule.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-8 xl:col-span-9 space-y-6"
        >
          {/* Module Header */}
          <GlassContainer className="p-5 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-bold px-2.5 py-1 rounded-lg bg-petrol-600 text-white">
                  {activeModule.code}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/75 border border-slate-200 font-mono text-slate-700">
                  <FileText className="w-3.5 h-3.5 text-petrol-600" />
                  Sumber: {activeModule.sourceFile}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/75 border border-slate-200 font-mono text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  ~{activeModule.readMinutes} menit baca
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleComplete}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border transition-all ${
                  isCompleted
                    ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                    : 'bg-white/80 hover:bg-white text-slate-700 border-slate-300'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompleted ? 'Modul Selesai' : 'Tandai Selesai'}</span>
              </button>
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-mineral-900">
                {activeModule.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed prose-width">
                {activeModule.subtitle}
              </p>
            </div>

            {/* Learning Objectives */}
            <div className="rounded-xl bg-white/65 border border-slate-200/80 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-petrol-700">
                <BookOpen className="w-4 h-4" />
                <span>Capaian Pembelajaran Modul</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {activeModule.learningObjectives.map((obj, i) => (
                  <li key={i} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                    <span className="font-mono text-xs font-bold text-petrol-600 mt-0.5">
                      0{i + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Section TOC */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-500">Daftar Isi:</span>
              {activeModule.sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/75 hover:bg-white border border-slate-200 text-petrol-700 transition-colors"
                >
                  {sec.title}
                </a>
              ))}
            </div>
          </GlassContainer>

          {/* Bespoke SVG Concept Diagram */}
          <ConceptDiagram
            diagramId={activeModule.diagramId}
            title={activeModule.diagramTitle}
            caption={activeModule.diagramCaption}
          />

          {/* Content Sections */}
          {activeModule.sections.map((sec) => (
            <GlassContainer key={sec.id} id={sec.id} className="p-5 sm:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-mineral-900 border-b border-slate-200/70 pb-3">
                {sec.title}
              </h2>

              <div className="space-y-3 prose-width">
                {sec.paragraphs?.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              {/* Key Points Grid */}
              {sec.keyPoints && sec.keyPoints.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  {sec.keyPoints.map((kp, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/75 border border-slate-200/90 p-4 space-y-1.5"
                    >
                      <div className="text-xs font-bold uppercase tracking-wide text-petrol-700">
                        {kp.label}
                      </div>
                      <div className="font-mono text-xs sm:text-sm font-semibold text-mineral-900 bg-slate-100/90 px-2.5 py-1.5 rounded-lg overflow-x-auto">
                        {kp.formula}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {kp.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Data Table */}
              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200/90 bg-white/80 my-3">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-petrol-600 text-white">
                        {sec.table.headers.map((h, i) => (
                          <th key={i} className="py-2.5 px-3.5 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-petrol-50/40 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3.5 text-slate-700 align-top ${
                                cIdx === 0 ? 'font-semibold text-mineral-900' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Everyday Real-World Callout */}
              {sec.realWorld && (
                <RealWorldCallout
                  title={sec.realWorld.title}
                  scenario={sec.realWorld.scenario}
                  explanation={sec.realWorld.explanation}
                />
              )}

              {/* Editorial Clarification Note */}
              {sec.editorialNote && (
                <div className="rounded-xl bg-petrol-50/80 border border-petrol-200/80 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-petrol-900">
                  <AlertCircle className="w-4 h-4 text-petrol-700 flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{sec.editorialNote}</p>
                </div>
              )}
            </GlassContainer>
          ))}

          {/* Interactive Exercises from Source Deck */}
          {activeModule.exercises && activeModule.exercises.length > 0 && (
            <GlassContainer className="p-5 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200/70 pb-3">
                <ListChecks className="w-5 h-5 text-petrol-600" />
                <h2 className="font-display text-xl font-bold text-mineral-900">
                  Latihan Mandiri &amp; Kunci Pembahasan ({activeModule.code})
                </h2>
              </div>

              <div className="space-y-3">
                {activeModule.exercises.map((ex, idx) => {
                  const isOpen = !!revealedExercises[`${activeModule.id}_${idx}`];
                  return (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/75 border border-slate-200/90 p-4 space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-sm sm:text-base font-semibold text-mineral-900">
                          <span className="font-mono text-petrol-600 mr-2">#{idx + 1}</span>
                          {ex.prompt}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleExercise(idx)}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 flex-shrink-0 transition-colors"
                        >
                          {isOpen ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Tutup Kunci</span>
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Lihat Jawaban</span>
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>

                      {isOpen && (
                        <div className="rounded-lg bg-teal-50/85 border border-teal-200 p-3.5 space-y-1 text-xs sm:text-sm">
                          <p className="font-bold text-teal-900">Jawaban: {ex.answer}</p>
                          <p className="text-slate-700 leading-relaxed">{ex.reason}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </GlassContainer>
          )}

          {/* Module Bottom Navigation */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            {prevModule ? (
              <button
                type="button"
                onClick={() => handleSelectModule(prevModule.id)}
                className="min-h-[48px] px-4 py-2.5 rounded-xl glass-panel text-left flex items-center gap-2.5 hover:bg-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-petrol-600 flex-shrink-0" />
                <div>
                  <span className="block text-[11px] font-mono text-slate-500">Sebelumnya</span>
                  <span className="block text-sm font-semibold text-mineral-900">
                    {prevModule.code} · {prevModule.title}
                  </span>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextModule ? (
              <button
                type="button"
                onClick={() => handleSelectModule(nextModule.id)}
                className="min-h-[48px] px-4 py-2.5 rounded-xl glass-panel text-right flex items-center justify-end gap-2.5 hover:bg-white transition-colors"
              >
                <div>
                  <span className="block text-[11px] font-mono text-slate-500">Berikutnya</span>
                  <span className="block text-sm font-semibold text-mineral-900">
                    {nextModule.code} · {nextModule.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-petrol-600 flex-shrink-0" />
              </button>
            ) : (
              <Link
                to="/kuis"
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-petrol-600 hover:bg-petrol-700 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <span>Lanjut ke Kuis Acak</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </motion.main>
      </div>
    </div>
  );
}
