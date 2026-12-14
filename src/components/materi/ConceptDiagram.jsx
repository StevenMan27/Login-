import { lazy, Suspense } from 'react';
import { Layers } from 'lucide-react';
import GlassContainer from '../layout/GlassContainer';

const DIAGRAM_MAP = {
  mod1: lazy(() => import('../svgs/DiagramModule1')),
  mod2: lazy(() => import('../svgs/DiagramModule2')),
  mod3: lazy(() => import('../svgs/DiagramModule3')),
  mod4: lazy(() => import('../svgs/DiagramModule4')),
  mod5: lazy(() => import('../svgs/DiagramModule5')),
  mod6: lazy(() => import('../svgs/DiagramModule6')),
  mod7: lazy(() => import('../svgs/DiagramModule7')),
  mod8: lazy(() => import('../svgs/DiagramModule8')),
  mod9: lazy(() => import('../svgs/DiagramModule9'))
};

export default function ConceptDiagram({ diagramId, title, caption }) {
  const DiagramComponent = DIAGRAM_MAP[diagramId];
  if (!DiagramComponent) return null;

  return (
    <GlassContainer subtle className="p-4 sm:p-6 my-6">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-petrol-700 mb-3">
        <Layers className="w-4 h-4" />
        <span>Diagram Visual: {title}</span>
      </div>

      <div className="rounded-xl bg-white/60 border border-slate-200/70 p-3 sm:p-4 overflow-hidden">
        <Suspense
          fallback={
            <div className="h-48 flex items-center justify-center text-xs text-slate-500 font-mono">
              Memuat diagram konsep...
            </div>
          }
        >
          <DiagramComponent />
        </Suspense>
      </div>

      {caption && (
        <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {caption}
        </p>
      )}
    </GlassContainer>
  );
}
