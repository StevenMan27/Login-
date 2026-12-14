import { motion } from 'framer-motion';

export default function DiagramModule4() {
  return (
    <svg
      viewBox="0 0 760 250"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Spektrum tautologi, kontingensi, dan kontradiksi"
    >
      <defs>
        <marker id="arr4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#475569" />
        </marker>
      </defs>

      {/* Tautologi */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <rect x="20" y="28" width="215" height="146" rx="16" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.8" />
        <text x="127" y="58" textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="700">Tautologi</text>
        <rect x="52" y="72" width="150" height="28" rx="8" fill="#FFFFFF" stroke="#99F6E4" />
        <text x="127" y="90" textAnchor="middle" fill="#0F172A" fontSize="12" fontFamily="JetBrains Mono, monospace">[ T, T, T, T ]</text>
        <text x="127" y="122" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">Sifat: Valid</text>
        <text x="127" y="144" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">Contoh: p ∨ ¬p</text>
      </motion.g>

      {/* Kontingensi */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <rect x="272" y="28" width="215" height="146" rx="16" fill="#F0F7FA" stroke="#1B6B93" strokeWidth="1.8" />
        <text x="380" y="58" textAnchor="middle" fill="#104460" fontSize="15" fontWeight="700">Kontingensi</text>
        <rect x="305" y="72" width="150" height="28" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
        <text x="380" y="90" textAnchor="middle" fill="#0F172A" fontSize="12" fontFamily="JetBrains Mono, monospace">[ T, F, T, T ]</text>
        <text x="380" y="122" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">Satisfiable, Tak Valid</text>
        <text x="380" y="144" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">Contoh: p → q</text>
      </motion.g>

      {/* Kontradiksi */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
        <rect x="525" y="28" width="215" height="146" rx="16" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.8" />
        <text x="632" y="58" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="700">Kontradiksi</text>
        <rect x="557" y="72" width="150" height="28" rx="8" fill="#FFFFFF" stroke="#FDE68A" />
        <text x="632" y="90" textAnchor="middle" fill="#0F172A" fontSize="12" fontFamily="JetBrains Mono, monospace">[ F, F, F, F ]</text>
        <text x="632" y="122" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">Sifat: Unsatisfiable</text>
        <text x="632" y="144" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">Contoh: p ∧ ¬p</text>
      </motion.g>

      {/* Negation Symmetry Bar */}
      <motion.path
        d="M127,184 L127,214 L632,214 L632,184"
        fill="none" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arr4)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.25 }}
      />
      <rect x="220" y="198" width="320" height="32" rx="10" fill="rgba(255,255,255,0.9)" stroke="#CBD5E1" />
      <text x="380" y="218" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600">
        Operator Negasi (¬) membalik Tautologi ↔ Kontradiksi
      </text>
    </svg>
  );
}
