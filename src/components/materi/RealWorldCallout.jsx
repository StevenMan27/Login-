import { Lightbulb } from 'lucide-react';

export default function RealWorldCallout({ title, scenario, explanation }) {
  return (
    <div className="my-5 rounded-2xl border border-amber-200/80 bg-amber-50/70 backdrop-blur-md p-4 sm:p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-xl bg-amber-100 border border-amber-200 text-amber-800 flex items-center justify-center">
          <Lightbulb className="w-4 h-4" />
        </div>
        <div className="space-y-2">
          <h4 className="font-display font-bold text-sm sm:text-base text-amber-950">
            {title}
          </h4>
          <p className="text-sm text-slate-800 font-medium leading-relaxed">
            {scenario}
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            {explanation}
          </p>
        </div>
      </div>
    </div>
  );
}
